namespace ControleGastos.DTOs.Report
{
    public class CategoriesReportDto
    {
        public List<CategoryTotalsDto> Categories { get; set; } = new();

        public double GrandTotalIncome { get; set; }
        public double GrandTotalExpense { get; set; }

        public double GrandBalance => GrandTotalIncome - GrandTotalExpense;
    }
}
