import { Board } from "@/types";

let nextId = 100;
export function generateId(): string {
  return `card-${nextId++}`;
}

export const initialBoard: Board = {
  title: "Project Alpha",
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      cards: [
        {
          id: "card-1",
          title: "Research competitor landscape",
          details:
            "Analyze top 5 competitors and document their key features, pricing, and market positioning.",
        },
        {
          id: "card-2",
          title: "Define MVP scope",
          details:
            "Outline the minimum viable product features based on user research findings.",
        },
        {
          id: "card-3",
          title: "Set up analytics pipeline",
          details:
            "Integrate event tracking for user interactions and funnel analysis.",
        },
      ],
    },
    {
      id: "col-todo",
      title: "To Do",
      cards: [
        {
          id: "card-4",
          title: "Design onboarding flow",
          details:
            "Create wireframes for the 3-step onboarding process including account setup and preferences.",
        },
        {
          id: "card-5",
          title: "Write API specification",
          details:
            "Document REST endpoints for user management and data retrieval.",
        },
      ],
    },
    {
      id: "col-progress",
      title: "In Progress",
      cards: [
        {
          id: "card-6",
          title: "Build authentication module",
          details:
            "Implement login, registration, and password reset with JWT tokens.",
        },
        {
          id: "card-7",
          title: "Create component library",
          details:
            "Build reusable UI components: buttons, inputs, cards, modals, and navigation.",
        },
        {
          id: "card-8",
          title: "Database schema design",
          details:
            "Design and implement the relational database schema for core entities.",
        },
      ],
    },
    {
      id: "col-review",
      title: "Review",
      cards: [
        {
          id: "card-9",
          title: "Landing page redesign",
          details:
            "Review the updated hero section, feature highlights, and call-to-action placement.",
        },
        {
          id: "card-10",
          title: "Performance audit",
          details:
            "Review Lighthouse scores and address any critical performance bottlenecks.",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      cards: [
        {
          id: "card-11",
          title: "Project kickoff meeting",
          details:
            "Conducted kickoff with stakeholders. Aligned on timeline and deliverables.",
        },
        {
          id: "card-12",
          title: "Set up CI/CD pipeline",
          details:
            "Configured GitHub Actions for automated testing and deployment to staging.",
        },
        {
          id: "card-13",
          title: "Brand guidelines finalized",
          details:
            "Approved color palette, typography, and logo usage guidelines.",
        },
      ],
    },
  ],
};
