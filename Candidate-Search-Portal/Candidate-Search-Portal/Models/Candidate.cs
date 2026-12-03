namespace Candidate_Search_Portal.Models
{
    public class Candidate
    {
        public int CandidateId { get; set; }

        public int UserId { get; set; }

        public string Name { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;

        public string Location { get; set; } = string.Empty;
        public DateTime DOB { get; set; }

        public string Gender { get; set; } = string.Empty;
        public string Education { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastLogin { get; set; }
        public User User { get; set; } = null!;
    }
}
