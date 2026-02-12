using ControleGastos.Models.Enums;

namespace ControleGastos.DTOs.Category
{
    public class CategoryResponseDto
    {
        public int Id { get; set; }
        public string Description { get; set; } 
        public PurposeCategory Purpose { get; set; }
    }
}
