namespace ControleGastos.DTOs.Report
{
    public class CategoryTotalsDto
    {
        public int CategoryId { get; set; }
        public string CategoryDescription { get; set; } 

        public double TotalIncome { get; set; }
        public double TotalExpense { get; set; }

        public double Balance => TotalIncome - TotalExpense;
    }
}
