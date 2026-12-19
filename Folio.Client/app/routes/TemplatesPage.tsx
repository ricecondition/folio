import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { listTemplatesService } from "~/api/listTemplatesService";
import DataTable from "~/components/DataTable";
import Title from "~/components/Title";
import type { Template } from "~/types/Template";
import LoadingErrorWrapper from "~/wrappers/LoadingErrorWrapper";

const TemplatesPage = () => {

  const nav = useNavigate();
  const [templates, setTemplates] = useState<Template[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchTemplates = async () => {
    try {
      setIsLoading(true);
      const payload = await listTemplatesService();
      setTemplates(payload as Template[]);
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  const columns: GridColDef<(typeof templates)[number]>[] = [
    //{ field: 'id', headerName: 'ID', flex: 0.3},
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
    },
    { field: "description", headerName: 'Description', type: "string", flex: 2,},
    { field: "laplacianVarianceThreshold", headerName: 'LVT', type: "number", flex: 0.5, description: "Laplacian Variance Threshold"},
    { field: "createdAt", headerName: 'Created', type: "dateTime", flex: 1, valueGetter: (v) => new Date(v)},
    { field: "updatedAt", headerName: 'Updated', type: "dateTime", flex: 1, valueGetter: (v) => new Date(v)},
    //{ field: "schema", headerName: 'Schema', type: "longText", flex: 3,},
  ];

  useEffect(() => {
    fetchTemplates();
  }, []);

  return (
    <div className="flex flex-col h-full w-full px-1">
      <div className="flex justify-between mb-2">
        <Title title="Templates" />
        <button className="btn btn-circle btn-soft ml-2" onClick={() => nav("new")}>➕</button>
      </div>
      <LoadingErrorWrapper  errorMessage={errorMessage} isLoading={false}>
        <DataTable rows={templates} columns={columns} onRowClick={(params) => nav(params.id as any)} isLoading={isLoading} />
      </LoadingErrorWrapper>
    </div>
  )
}

export default TemplatesPage;
