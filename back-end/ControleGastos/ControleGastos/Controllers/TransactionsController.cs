using ControleGastos.DTOs.Transaction;
using ControleGastos.Models;
using ControleGastos.Services;
using ControleGastos.Services.Interface;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers
{
    //Controle de Transação, que são os metodos que a api fornece para o nosso front end
    [ApiController]
    [Route("api/transaction")]
    public class TransactionsController : ControllerBase
    {
        //Variavel de conexão tanto com os servicos, quanto o context, onde pudemos usar as função entity, criando mais uma camada de encapsulamento
        private readonly ITransactionService _transactionService;

        //O construtor da classe
        public TransactionsController(ITransactionService transactionService)
        {
            _transactionService = transactionService;
        }
        //Cria uma transação
        [HttpPost("create")]
        public async Task<ActionResult<TransactionResponseDto>> Create(CreateTransactionDto dto)
        {
            try
            {
                var transaction = new Transaction
                {
                    Description = dto.Description,
                    Value = dto.Value,
                    Type = dto.Type,
                    PeopleId = dto.PeopleId,
                    CategoryId = dto.CategoryId
                };
                var created = await _transactionService.CreateAsync(transaction);

                var response = new TransactionResponseDto
                {
                    Id = created.Id,
                    Description = created.Description,
                    Value = created.Value,
                    Type = created.Type,
                    PeopleName = created.People!.Name,
                    CategoryDescription = created.Category!.Description
                };

                return Ok(response);

            }
            catch (Exception ex)
            {
                
                return BadRequest(ex.Message);
            }
        }
        //Visualização de todo as transações, para a listagem
        [HttpGet("viewAll")]
        public async Task<ActionResult<List<TransactionResponseDto>>> GetAll()
        {
            return Ok(await _transactionService.ViewAllAsync());
        }

        //Deleta a transação pelo Id sua chava Primaria
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _transactionService.DeleteAsync(id);
            return NoContent();
        }
    }
}
