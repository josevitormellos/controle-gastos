using ControleGastos.Data;
using ControleGastos.Models;
using ControleGastos.Services.Interface;
using Microsoft.EntityFrameworkCore;
using System;

namespace ControleGastos.Services
{
    //Segue o mesmo padrão que as categorias explicam, tem uma função de CRUD
    public class PeopleService : IPeopleService
    {
        private readonly AppDbContext _context;

        public PeopleService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<People> CreateAsync(People people)
        {
            _context.Peoples.Add(people);
            await _context.SaveChangesAsync();
            return people;
        }

        public async Task<IEnumerable<People>> ViewAllAsync()
        {
            return await _context.Peoples
                .AsNoTracking()
                .ToListAsync();
        }
        //Aqui a um metodo de encontrar e retornar apenas uma linha, que seria a pessoa com o id enviado
        public async Task<People?> GetByIdAsync(int id)
        {
            return await _context.Peoples
                .Include(p => p.Transactions)
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task UpdateAsync(People people)
        {
            _context.Peoples.Update(people);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var people = await _context.Peoples.FindAsync(id);
            if (people == null)
                throw new Exception("Pessoa não encontrada.");

            _context.Peoples.Remove(people);
            await _context.SaveChangesAsync();
        }
    }
}
