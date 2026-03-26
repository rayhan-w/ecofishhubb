import { useQuery, useQueryClient } from "@tanstack/react-query";
import { teamMembersAPI } from "@/lib/api";
import { AdminCrudTable, FieldConfig } from "./AdminCrudTable";

const fields: FieldConfig[] = [
  { key: "name", label: "Name", required: true },
  { key: "role", label: "Role", required: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "imageUrl", label: "Image URL" },
  { key: "sortOrder", label: "Sort Order" },
];

const AdminTeam = () => {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-team"],
    queryFn: teamMembersAPI.getAll,
  });

  const add = async (item: any) => {
    await teamMembersAPI.create({
      name: item.name,
      role: item.role,
      description: item.description || null,
      imageUrl: item.imageUrl || null,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-team"] });
  };

  const update = async (id: string, item: any) => {
    await teamMembersAPI.update(id, {
      name: item.name,
      role: item.role,
      description: item.description || null,
      imageUrl: item.imageUrl || null,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-team"] });
  };

  const del = async (id: string) => {
    await teamMembersAPI.delete(id);
    qc.invalidateQueries({ queryKey: ["admin-team"] });
  };

  return (
    <AdminCrudTable
      title="Team Members"
      data={data}
      fields={fields}
      displayColumns={["imageUrl", "name", "role"]}
      onAdd={add}
      onUpdate={update}
      onDelete={del}
      loading={isLoading}
    />
  );
};

export default AdminTeam;
