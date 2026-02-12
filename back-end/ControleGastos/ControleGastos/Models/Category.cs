using ControleGastos.Models.Enums;
using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Models
{
    
    public class Category
    {
        public int Id { get; set; }

        [Required]
        public string Description { get; set; }
        
        [Required]
        public PurposeCategory Purpose { get; set; }

    }
}
