using ControleGastos.Models.Enums;
using System.ComponentModel.DataAnnotations;

namespace ControleGastos.DTOs.Transaction
{
    public class CreateTransactionDto
    {
        [Required]
        [MaxLength(500)]
        public string Description { get; set; } = string.Empty;

        [Required]
        public double Value { get; set; }

        [Required]
        public TypeTransaction Type { get; set; }

        [Required]
        public int PeopleId { get; set; }

        [Required]
        public int CategoryId { get; set; }

    }
}
