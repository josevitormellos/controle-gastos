namespace ControleGastos.DTOs.Report
{
    public class PeoplesReportDto
    {
        public List<PeopleTotalsDto> Peoples { get; set; } = new();

        public double GrandTotalIncome { get; set; }
        public double GrandTotalExpense { get; set; }

        public double GrandBalance => GrandTotalIncome - GrandTotalExpense;
    }
}
