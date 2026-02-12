using ControleGastos.Models.Enums;
using System.ComponentModel.DataAnnotations;

namespace ControleGastos.DTOs.Category
{
    public class CreateCategoryDto
    {
        [Required]
        [MaxLength(500)]
        public string Description { get; set; } 

        [Required]
        public PurposeCategory Purpose { get; set; }
    }
}
