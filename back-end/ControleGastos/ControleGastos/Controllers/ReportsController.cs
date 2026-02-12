using ControleGastos.DTOs.Report;
using ControleGastos.Services.Interface;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers
{
    //Controle de Reporte e relatorio, que são os metodos que a api fornece para o nosso front end
    [ApiController]
    [Route("api/report")]
    public class ReportsController : ControllerBase
    {
        private readonly IReportService _reportService;

        public ReportsController(IReportService reportService)
        {
            _reportService = reportService;
        }

        //Metodo que faz a tabela e calcula todos os dados de cada pessoa que foi cadastrada, tanto os gastos , quanto a receita
        [HttpGet("peoples")]
        public async Task<ActionResult<PeoplesReportDto>> GetTotalsByPeople()
        {
            var report = await _reportService.GetTotalsByPeopleAsync();
            return Ok(report);
        }

        //Metodo extra que é feito por categoria, mostrando o valor geral de cada categoria em vez de fazer com as pessoas
        [HttpGet("categories")]
        public async Task<ActionResult<CategoriesReportDto>> GetTotalsByCategory()
        {
            var report = await _reportService.GetTotalsByCategoryAsync();
            return Ok(report);
        }
    }
}
