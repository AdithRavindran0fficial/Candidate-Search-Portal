namespace Candidate_Search_Portal.DTO.CandidateDTO
{
    public class CandidateRespdto
    {
        public int PerPage { get; set; }
        public int TotalPage { get; set; }
        public int CurrentPage { get; set; }
        public List<CandidateDto> Candidates { get; set; } = new List<CandidateDto>();
    }
    public class CandidateDto
    {
        public int CandidateId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;

        public string Location { get; set; } = string.Empty;
        public DateTime DOB { get; set; }

        public string Gender { get; set; } = string.Empty;
        public string Education { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastLogin { get; set; }
    }
}
