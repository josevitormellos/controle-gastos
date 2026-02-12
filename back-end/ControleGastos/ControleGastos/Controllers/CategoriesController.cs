using ControleGastos.DTOs.Category;
using ControleGastos.DTOs.Transaction;
using ControleGastos.Models;
using ControleGastos.Services;
using ControleGastos.Services.Interface;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers
{
    //Controle de Categoria, que são os metodos que a api fornece para o nosso front end
    [ApiController]
    [Route("api/category")]
    public class CategoriesController : ControllerBase
    {
        //Variavel de conexão tanto com os servicos, quanto o context, onde pudemos usar as função entity, criando mais uma camada de encapsulamento
        private readonly ICategoryService _categoryService;

        //O construtor da classe
        public CategoriesController(ICategoryService categoryService)
        {
            _categoryService = categoryService;
        }

        //Cria uma categoria
        [HttpPost("create")]
        public async Task<ActionResult<CategoryResponseDto>> Create(CreateCategoryDto dto)
        {
            try
            {
                var category = new Category
                {
                    Description = dto.Description,
                    Purpose = dto.Purpose,
                   
                };

                var created = await _categoryService.CreateAsync(category);

                var response = new CategoryResponseDto
                {
                    Id = created.Id,
                    Description = created.Description,
                    Purpose = dto.Purpose
                };

                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        //Visualização de todo as categorias, para a listagem
        [HttpGet("viewAll")]
        public async Task<ActionResult<IEnumerable<Category>>> GetAll()
        {
            return Ok(await _categoryService.GetAllAsync());
        }
        //Deleta a categoria pelo Id sua chava Primaria
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _categoryService.DeleteAsync(id);
            return NoContent();
        }
    }
}
