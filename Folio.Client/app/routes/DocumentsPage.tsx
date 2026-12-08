import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { listDocumentsService } from "~/api/listDocumentsService";
import DataTable from "~/components/DataTable";
import Title from "~/components/Title";
import type { Document, Evalutaion } from "~/types/Document";
import LoadingErrorWrapper from "~/wrappers/LoadingErrorWrapper";

const DocumentsPage = () => {

  const [documents, setDocuments] = useState<Document[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      const payload = await listDocumentsService();
      setDocuments(payload as Document[]);
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }


  useEffect(() => {
    fetchDocuments();
  }, []);

  const evaluationsListToObject = (evaluations: Evalutaion[]) => evaluations.reduce<Record<string, boolean>>((acc, item) => { acc[item.ruleIdentifier] = item.passed; return acc }, {});

  const columns: GridColDef<(typeof documents)[number]>[] = [
    //{ field: 'id', headerName: 'ID', flex: 0.3},
    { field: 'templateName', headerName: 'Template Name', flex: 0.8 },
    { field: 'fileName', headerName: 'File Name', flex: 1.2 },
    { field: "createdAt", headerName: 'Posted At', type: "dateTime", flex: 1, valueGetter: (v) => new Date(v)},
    { field: "status", headerName: 'Status', type: "string", flex: 0.7, },
    { field: "exceptionMessage", headerName: 'Error Message', flex: 1 },
    { field: "inputTokenUsage", headerName: "ITU", type: "number", flex: 0.3, description: "Input Token Usage"},
    { field: "outputTokenUsage", headerName: "OTU", type: "number", flex: 0.3, description: "Output Token Usage"},
    { field: "content", headerName: 'Content', type: "longText", flex: 1, },
    { field: "evaluations", headerName: 'Rule Evaluations', type: "longText", valueGetter: (v) => JSON.stringify(evaluationsListToObject(v)), flex: 1,},
  ];

  return (
    <div className="flex flex-col h-full w-full px-1">
      <div className="flex justify-between mb-2">
        <Title title="Documents" />
        {/*<button className="btn btn-primary" onClick={() => nav("new")}>New</button>*/}
      </div>
      <LoadingErrorWrapper  errorMessage={errorMessage} isLoading={false}>
        <DataTable rows={documents} columns={columns} isLoading={isLoading} />
      </LoadingErrorWrapper>
    </div>
  )
}

export default DocumentsPage;
