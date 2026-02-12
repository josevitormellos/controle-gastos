namespace ControleGastos.DTOs.Report
{
    public class PeopleTotalsDto
    {
        public int PeopleId { get; set; }
        public string PeopleName { get; set; } 

        public double TotalIncome { get; set; }
        public double TotalExpense { get; set; }

        public double Balance => TotalIncome - TotalExpense;
    }
}
