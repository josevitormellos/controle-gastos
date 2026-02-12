using ControleGastos.Models.Enums;
using System;
using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Models
{
    public class Transaction
    {
        public int Id { get; set; }
        
        [Required]
        public string Description { get; set; }
        
        [Required]
        public double Value { get; set; }

        [Required]
        public TypeTransaction Type {  get; set; }

        [Required]
        public int PeopleId { get; set; }
        public People? People { get; set; }

        [Required]
        public int CategoryId { get; set; }
        public Category? Category { get; set; }
    }
}
