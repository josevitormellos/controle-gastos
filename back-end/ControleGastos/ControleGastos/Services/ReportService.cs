using ControleGastos.Data;
using ControleGastos.DTOs.Report;
using ControleGastos.Models.Enums;
using ControleGastos.Services.Interface;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Services
{
    public class ReportService : IReportService
    {
        private readonly AppDbContext _context;

        public ReportService(AppDbContext context)
        {
            _context = context;
        }

        // Aqui a 2 metodos novos sendo esse o que busca e retorna todas as transações feito por todas as pessaos cadastradas.
        public async Task<PeoplesReportDto> GetTotalsByPeopleAsync()
        {
            
            var data = await _context.Peoples
                .AsNoTracking() //novamente serve para casos como esse que o entity não vai fazer nenhuma alteração
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    Transactions = p.Transactions.Select(t => new
                    {
                        t.Value,
                        t.Type
                    })
                })
                .ToListAsync();
            //A ideia é trazer todas as pessoas ,mas calculadas com seu total de despesas e receita
            var peoplesTotals = data.Select(p => new PeopleTotalsDto
            {
                PeopleId = p.Id,
                PeopleName = p.Name,
                TotalIncome = p.Transactions
                    .Where(t => t.Type == TypeTransaction.Receita)
                    .Sum(t => t.Value),
                TotalExpense = p.Transactions
                    .Where(t => t.Type == TypeTransaction.Despesa)
                    .Sum(t => t.Value)
            }).ToList();
            //Utilizaamos os DTO para dar mais uma camada crianço assim uma conexão entre o controller e o service
            var report = new PeoplesReportDto
            {
                Peoples = peoplesTotals,
                GrandTotalIncome = peoplesTotals.Sum(p => p.TotalIncome),
                GrandTotalExpense = peoplesTotals.Sum(p => p.TotalExpense)
            };

            return report;
        }
        //Aqui é um metodo extra do projeto que é apenas pra ver o total de forma diferente , calculando por categoria, o final será o mesmo resultado, mas é interessante ver por outros pontos de vista
        public async Task<CategoriesReportDto> GetTotalsByCategoryAsync()
        {
            var transactions = await _context.Transactions
                .AsNoTracking()
                .Include(t => t.Category)
                .ToListAsync();

            var categoryTotals = transactions
                .GroupBy(t => new
                {
                    t.CategoryId,
                    t.Category.Description
                })
                .Select(g => new CategoryTotalsDto
                {
                    CategoryId = g.Key.CategoryId,
                    CategoryDescription = g.Key.Description,
                    TotalIncome = g
                        .Where(t => t.Type == TypeTransaction.Receita)
                        .Sum(t => t.Value),
                    TotalExpense = g
                        .Where(t => t.Type == TypeTransaction.Despesa)
                        .Sum(t => t.Value)
                })
                .ToList();

            return new CategoriesReportDto
            {
                Categories = categoryTotals,
                GrandTotalIncome = categoryTotals.Sum(c => c.TotalIncome),
                GrandTotalExpense = categoryTotals.Sum(c => c.TotalExpense)
            };
        }
    }
}
