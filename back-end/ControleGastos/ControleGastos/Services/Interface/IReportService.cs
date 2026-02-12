using ControleGastos.DTOs.Report;

namespace ControleGastos.Services.Interface
{
    public interface IReportService
    {
        Task<PeoplesReportDto> GetTotalsByPeopleAsync();
        Task<CategoriesReportDto> GetTotalsByCategoryAsync();
    }
}
