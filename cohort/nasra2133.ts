interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const nasra: CohortMember = {
  name: "Nasra Ahmed",
  location: "Garissa, Kenya",
  goals: [
    "Become a skilled software engineer",
    "Learn full-stack development",
    "Build useful technology solutions",
    "Collaborate with other developers"
  ],
  githubUrl: "https://github.com/nasra2133"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(nasra));