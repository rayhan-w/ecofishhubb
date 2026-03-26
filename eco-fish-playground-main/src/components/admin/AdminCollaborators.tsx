import { useQuery, useQueryClient } from "@tanstack/react-query";
import { collaboratorsAPI } from "@/lib/api";
import { AdminCrudTable, FieldConfig } from "./AdminCrudTable";

const fields: FieldConfig[] = [
  { key: "name", label: "Name", required: true },
  { key: "affiliation", label: "Affiliation", type: "textarea" },
  { key: "phone", label: "Phone" },
  { key: "email", label: "Email" },
  { key: "imageUrl", label: "Image URL" },
  { key: "sortOrder", label: "Sort Order" },
];

const AdminCollaborators = () => {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-collaborators"],
    queryFn: collaboratorsAPI.getAll,
  });

  const add = async (item: any) => {
    await collaboratorsAPI.create({
      name: item.name,
      affiliation: item.affiliation || null,
      phone: item.phone || null,
      email: item.email || null,
      imageUrl: item.imageUrl || null,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-collaborators"] });
  };

  const update = async (id: string, item: any) => {
    await collaboratorsAPI.update(id, {
      name: item.name,
      affiliation: item.affiliation || null,
      phone: item.phone || null,
      email: item.email || null,
      imageUrl: item.imageUrl || null,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-collaborators"] });
  };

  const del = async (id: string) => {
    await collaboratorsAPI.delete(id);
    qc.invalidateQueries({ queryKey: ["admin-collaborators"] });
  };

  return (
    <AdminCrudTable
      title="Collaborators"
      data={data}
      fields={fields}
      displayColumns={["imageUrl", "name", "affiliation"]}
      onAdd={add}
      onUpdate={update}
      onDelete={del}
      loading={isLoading}
    />
  );
};

export default AdminCollaborators;
