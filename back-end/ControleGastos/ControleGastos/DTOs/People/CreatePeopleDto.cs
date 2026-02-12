using System.ComponentModel.DataAnnotations;

namespace ControleGastos.DTOs.People
{
    public class CreatePeopleDto
    {
        [Required]
        public string Name { get; set; }

        [Required]
        public DateTime BirthDate { get; set; }
    }
}
