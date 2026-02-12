using ControleGastos.Models;
using System;

namespace ControleGastos.Services.Interface
{
    public interface IPeopleService
    {
        Task<People> CreateAsync(People people);
        Task<IEnumerable<People>> ViewAllAsync();
        Task<People?> GetByIdAsync(int id);
        Task UpdateAsync(People people);
        Task DeleteAsync(int id);
    }
}
