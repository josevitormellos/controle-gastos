using ControleGastos.Models.Enums;

namespace ControleGastos.DTOs.Transaction
{
    public class TransactionResponseDto
    {
        public int Id { get; set; }
        public string Description { get; set; } 
        public double Value { get; set; }
        public TypeTransaction Type { get; set; }

        public string PeopleName { get; set; } 
        public string CategoryDescription { get; set; }
    }
}
