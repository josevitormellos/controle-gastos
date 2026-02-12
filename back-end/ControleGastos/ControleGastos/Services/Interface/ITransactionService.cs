using ControleGastos.DTOs.Transaction;
using ControleGastos.Models;

namespace ControleGastos.Services.Interface
{
    public interface ITransactionService
    {
        Task<Transaction> CreateAsync(Transaction transaction);
        Task<IEnumerable<TransactionResponseDto>> ViewAllAsync();

        Task DeleteAsync(int id);
    }
}
