export type Teacher = {
  name: string;
  // A profile or social page; the name becomes a link once this is set.
  link?: string;
};

// Stand-ins: her teachers' names are kept to the private site.
export const guru: Teacher = { name: "Her Guru" };

export const formerTeachers: Teacher[] = [
  { name: "Her Teacher 1" },
  { name: "Her Teacher 2" },
];
