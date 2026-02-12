using System.ComponentModel.DataAnnotations;

namespace ControleGastos.DTOs
{
    public class GetDto
    {
        [Required]
        public int Id { get; set; }
    }
}
