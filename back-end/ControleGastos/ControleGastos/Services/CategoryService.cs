using ControleGastos.Data;
using ControleGastos.Models;
using ControleGastos.Services.Interface;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly AppDbContext _context;

        public CategoryService(AppDbContext context)
        {
            _context = context;
        }
        //Cria a categoria no nosso context e depois salva ela no banco. Interessante mostrar que todos os metodos estão assincronos para melhor desempenho do projeto e que pelo sqlserver ser um BD pesado, as vezes é interessante fazer com que o projeto continue fluindo.
        public async Task<Category> CreateAsync(Category category)
        {
            _context.Categories.Add(category);
            await _context.SaveChangesAsync();
            return category;
        }

        //pega todos as categorias
        public async Task<IEnumerable<Category>> GetAllAsync()
        {
            return await _context.Categories
                .AsNoTracking() // uma forma de ler dados, sem gastar demais o EF, pois serve em casos que não tem alterações
                .ToListAsync();
        }

        //Deleta pela chave primaria, caso encontre a categoria, caso encontre ele vai na list de categoria que é como o entity representa a tabela e procura pelo category com esses dados e remove.
        public async Task DeleteAsync(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            if (category == null)
                throw new Exception("Categoria não encontrada.");

            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();
        }
    }
}
