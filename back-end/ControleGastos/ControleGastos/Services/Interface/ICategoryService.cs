using ControleGastos.Models;

namespace ControleGastos.Services.Interface
{
    public interface ICategoryService
    {
        Task<Category> CreateAsync(Category category);
        Task<IEnumerable<Category>> GetAllAsync();

        Task DeleteAsync(int id);
    }
}
