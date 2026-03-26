import { useQuery, useQueryClient } from "@tanstack/react-query";
import { publicationsAPI } from "@/lib/api";
import { AdminCrudTable, FieldConfig } from "./AdminCrudTable";

const fields: FieldConfig[] = [
  { key: "content", label: "Publication (HTML allowed)", type: "textarea", required: true },
  { key: "sortOrder", label: "Sort Order" },
];

const AdminPublications = () => {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-publications"],
    queryFn: publicationsAPI.getAll,
  });

  const add = async (item: any) => {
    await publicationsAPI.create({
      content: item.content,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-publications"] });
  };

  const update = async (id: string, item: any) => {
    await publicationsAPI.update(id, {
      content: item.content,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-publications"] });
  };

  const del = async (id: string) => {
    await publicationsAPI.delete(id);
    qc.invalidateQueries({ queryKey: ["admin-publications"] });
  };

  return (
    <AdminCrudTable
      title="Publications"
      data={data}
      fields={fields}
      displayColumns={["content", "sortOrder"]}
      onAdd={add}
      onUpdate={update}
      onDelete={del}
      loading={isLoading}
    />
  );
};

export default AdminPublications;
