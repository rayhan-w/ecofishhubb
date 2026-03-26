import { useQuery, useQueryClient } from "@tanstack/react-query";
import { researchProjectsAPI } from "@/lib/api";
import { AdminCrudTable, FieldConfig } from "./AdminCrudTable";

const fields: FieldConfig[] = [
  { key: "title", label: "Project Title", type: "textarea", required: true },
  { key: "status", label: "Status", type: "select", required: true, options: [
    { label: "Ongoing", value: "ongoing" },
    { label: "Completed", value: "completed" },
  ]},
  { key: "sortOrder", label: "Sort Order" },
];

const AdminProjects = () => {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: researchProjectsAPI.getAll,
  });

  const add = async (item: any) => {
    await researchProjectsAPI.create({
      title: item.title,
      status: item.status,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-projects"] });
  };

  const update = async (id: string, item: any) => {
    await researchProjectsAPI.update(id, {
      title: item.title,
      status: item.status,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-projects"] });
  };

  const del = async (id: string) => {
    await researchProjectsAPI.delete(id);
    qc.invalidateQueries({ queryKey: ["admin-projects"] });
  };

  return (
    <AdminCrudTable
      title="Research Projects"
      data={data}
      fields={fields}
      displayColumns={["title", "status"]}
      onAdd={add}
      onUpdate={update}
      onDelete={del}
      loading={isLoading}
    />
  );
};

export default AdminProjects;
