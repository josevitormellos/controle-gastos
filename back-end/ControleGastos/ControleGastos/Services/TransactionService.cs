using ControleGastos.Data;
using ControleGastos.DTOs.Transaction;
using ControleGastos.Models;
using ControleGastos.Models.Enums;
using ControleGastos.Services.Interface;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Services
{
    //Aqui segue com 2 apenas o inserir, remover e visualizar. Sem update
    public class TransactionService : ITransactionService
    {
        private readonly AppDbContext _context;

        public TransactionService(AppDbContext context)
        {
            _context = context;
        }

        //Antes de criar como a Transação tem chaves estrangeiras obrigatorias, ela tem que verificar se pessoa ou categoria existe
        public async Task<Transaction> CreateAsync(Transaction transaction)
        {
           
            var person = await _context.Peoples.FindAsync(transaction.PeopleId)
                ?? throw new Exception("Pessoa Não Encontrada");

            var category = await _context.Categories.FindAsync(transaction.CategoryId)
                ?? throw new Exception("Categoria não existe");

            
            if (transaction.Value <= 0)
                throw new Exception("Valor da transação tem que ser maior 0");

            //Verifica chamando o metodo de calcular idade, se já tem 18 ou mais, se sim ele pode criar receitas
            if (CalculateAge(person.BirthDate) < 18 &&
                transaction.Type == TypeTransaction.Receita)
            {
                throw new Exception("Menores de 18 anos não pode cadastrar receita, apenas despesas");
            }

            //A transação tem que ser da mesma categoria ou de ambas
            if (!IsCategoryAllowed(category.Purpose, transaction.Type))
            {
                throw new Exception("Category purpose does not allow this transaction type.");
            }

            _context.Transactions.Add(transaction);
            await _context.SaveChangesAsync();

            return transaction;
        }

        public async Task<IEnumerable<TransactionResponseDto>> ViewAllAsync()
        {
            var transactions = await _context.Transactions
           .Include(t => t.People)
           .Include(t => t.Category)
           .AsNoTracking()
           .ToListAsync();

            return transactions.Select(t => new TransactionResponseDto
            {
                Id = t.Id,
                Description = t.Description,
                Value = t.Value,
                Type = t.Type,
                PeopleName = t.People.Name,
                CategoryDescription = t.Category.Description
            }).ToList();
        }

       
        //Metodo para calcular idade do cliente
        private static int CalculateAge(DateTime birthDate)
        {
            var today = DateTime.Today;
            var age = today.Year - birthDate.Year;

            if (birthDate.Date > today.AddYears(-age))
                age--;

            return age;
        }
        //Verifica se o tipo de cadastro bate com o tipo finalidade da categoria
        private static bool IsCategoryAllowed(PurposeCategory purpose, TypeTransaction type)
        {
            return purpose switch
            {
                PurposeCategory.Ambas => true,
                PurposeCategory.Despesa => type == TypeTransaction.Despesa,
                PurposeCategory.Receita => type == TypeTransaction.Receita,
                _ => false
            };
        }

        public async Task DeleteAsync(int id)
        {
            var transaction = await _context.Transactions.FindAsync(id);
            if (transaction == null)
                throw new Exception("Transação não encontrada.");

            _context.Transactions.Remove(transaction);
            await _context.SaveChangesAsync();
        }
    }
}
