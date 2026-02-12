using System.ComponentModel.DataAnnotations;

namespace ControleGastos.DTOs.People
{
    public class UpdatePeopleDto
    {
        [Required]
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public DateTime BirthDate { get; set; }
    }
}
