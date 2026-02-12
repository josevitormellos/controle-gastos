
using ControleGastos.DTOs;
using ControleGastos.DTOs.People;
using ControleGastos.DTOs.Transaction;
using ControleGastos.Models;
using ControleGastos.Services;
using ControleGastos.Services.Interface;
using Microsoft.AspNetCore.Mvc;
using System;

namespace ControleGastos.Controllers
{
    //Controle de Pessoa, que são os metodos que a api fornece para o nosso front end
    [ApiController]
    [Route("api/people")]
    public class PeopleController : ControllerBase
    {
        //Variavel de conexão tanto com os servicos, quanto o context, onde pudemos usar as função entity, criando mais uma camada de encapsulamento
        private readonly IPeopleService _peopleService;

        //O construtor da classe
        public PeopleController(IPeopleService peopleService)
        {
            _peopleService = peopleService;
        }

        //Cria uma pessoa
        [HttpPost("create")]
        public async Task<ActionResult<PeopleResponseDto>> Create(CreatePeopleDto dto)
        {
            try
            {
                var people = new People
                {
                    Name = dto.Name,
                    BirthDate = dto.BirthDate,
                   
                };
                var created = await _peopleService.CreateAsync(people);

                var response = new PeopleResponseDto
                {
                    Id = created.Id,
                    Name = created.Name,
                    BirthDate = created.BirthDate
                };

                return Ok(response);

            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }

        //Visualização de todo as pessoas, para a listagem
        [HttpGet("viewAll")]
        public async Task<ActionResult<IEnumerable<People>>> ViewAll()
        {
            return Ok(await _peopleService.ViewAllAsync());
        }
      

        //Como pedido criar um update para alterar os dados da pessoa
        [HttpPut("update")]
        public async Task<IActionResult> Update(UpdatePeopleDto update)
        {
            People people = await _peopleService.GetByIdAsync(update.Id);
            if (people == null)
            {
                return BadRequest("Id não encontrado");
            }

            if(update.Name != people.Name)
            {
                people.Name = update.Name;
            }
            if(update.BirthDate != people.BirthDate)
            {
                people.BirthDate = update.BirthDate;
            }
            await _peopleService.UpdateAsync(people);
            return NoContent();
        }

        //Deleta a pessoa pelo Id sua chava Primaria
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _peopleService.DeleteAsync(id);
            return NoContent();
        }
    }
}
