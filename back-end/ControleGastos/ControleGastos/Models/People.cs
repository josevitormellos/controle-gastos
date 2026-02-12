using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Models
{
    public class People
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }
        
        [Required]
        public DateTime BirthDate { get; set; }
        public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }
}
