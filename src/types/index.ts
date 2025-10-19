export type CellData = {
  id: string;
  title: string;
  description?: string;
  descriptions?: { id: string; text: string }[];
  image: string;
  link: string;
};
