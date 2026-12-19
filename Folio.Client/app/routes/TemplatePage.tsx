import type { GridColDef, GridValidRowModel } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { deleteRuleService } from "~/api/deleteRuleService";
import { deleteTokenService } from "~/api/deleteTokenService";
import { getTemplateService } from "~/api/getTemplateService";
import { patchTemplateService } from "~/api/patchTemplateService";
import { updateRuleService } from "~/api/updateRuleService";
import DataTable from "~/components/DataTable";
import Spinner from "~/components/Spinner";
import { CreateTemplateRuleModal } from "~/modals/CreateTemplateRuleModal";
import { CreateTemplateTokenModal } from "~/modals/CreateTemplateTokenModal";
import type { TemplateRule, TemplateToken, TemplateWithDetails } from "~/types/TemplateWithDetails";
import type { UpdateRuleRequest } from "~/types/UpdateRuleRequest";
import type { UpdateTemplateRequest } from "~/types/UpdateTemplateRequest";
import LoadingErrorWrapper from "~/wrappers/LoadingErrorWrapper";

const TemplatePage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [rulesAreLoading, setRulesAreLoading] = useState<boolean>(false);
  const [tokensAreLoading, setTokensAreLoading] = useState<boolean>(false);

  const [template, setTemplate] = useState<TemplateWithDetails>();
  const [detailsInEditMode, setDetailsInEditMode] = useState<boolean>(false);

  const [ruleModalIsOpen, setRuleModalIsOpen] = useState<boolean>(false);
  const [tokenModalIsOpen, setTokenModalIsOpen] = useState<boolean>(false);

  const [updateTemplateRequest, setUpdateTemplateRequest] = useState<UpdateTemplateRequest>();

  const fetchData = async () => {
    const payload: TemplateWithDetails = await getTemplateService(id!);
    setTemplate(payload);
    updateUpdateTemplateRequest(payload);
  };

  const updateUpdateTemplateRequest = (template: TemplateWithDetails) => {
    setUpdateTemplateRequest({name: template.name, description: template.description, laplacianVarianceThreshold: template.laplacianVarianceThreshold} as UpdateTemplateRequest)
  };

  const onPageLoad = async () => {
    if (!id) {
      setErrorMessage("Oops, something went wrong! Missing ID.");
      setIsLoading(false);
      return;
    }

    try {
      await fetchData();
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  const handleEdit = async () => {
    await patchTemplateService(updateTemplateRequest!, id!);
    await fetchData();
    setDetailsInEditMode(false)
  };

  const handleRuleDelete = async (ruleId: string) => {
    setRulesAreLoading(true);
    try {
      await deleteRuleService(id!, ruleId);
      await fetchData();
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setRulesAreLoading(false);
    }
  };

  const handleRuleUpdate = async (newRow: GridValidRowModel, oldRow: GridValidRowModel): Promise<GridValidRowModel> => {
    try {
      setRulesAreLoading(true);
      await updateRuleService(id!, oldRow.id, newRow as UpdateRuleRequest);
      setRulesAreLoading(false);
      return newRow;
    } catch (error) {
      setErrorMessage((error as Error).message);
      setRulesAreLoading(false);
      return oldRow;
    }
  };

  const ruleModalConfirmed = async () => {
    setRuleModalIsOpen(false)
    setRulesAreLoading(true);
    try {
      await fetchData();
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setRulesAreLoading(false);
    }
  }

const tokenModalConfirmed = async () => {
  setTokenModalIsOpen(false)
  setTokensAreLoading(true);
  try {
    await fetchData();
  } catch (error) {
    setErrorMessage((error as Error).message);
  } finally {
    setTokensAreLoading(false);
  }
}

  const handleTokenDelete = async (tokenId: string) => {
    setTokensAreLoading(true);
    try {
      await deleteTokenService(id!, tokenId);
      await fetchData();
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setTokensAreLoading(false);
    }
  };

  useEffect(() => {
    onPageLoad();
  }, [id]); // Good practice to include id in dependencies

  if (isLoading) {
    return <Spinner message="Loading template..."/>;
  }

  const ruleColumns: GridColDef<TemplateRule>[] = [
    { field: 'identifier', headerName: 'Field Identifier', flex: 0.5, editable: true },
    { field: "text", headerName: 'Rule Text', type: "string", flex: 2, editable: true },
    { field: "isActive", headerName: 'Active', type: "boolean", flex: 0.3, editable: true },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      renderCell: (params) => (<button className="btn bg-white hover:bg-red-500 text-red-500 w-full hover:text-white h-full" onClick={() => handleRuleDelete(params.row.id)}>Delete</button>)
    },
  ];

  const tokenColumns: GridColDef<TemplateToken>[] = [
    { field: 'name', headerName: 'Name', flex: 1, editable: false },
    { field: "createdAt", headerName: 'Created', type: "dateTime", flex: 0.5, editable: false, valueGetter: (v) => new Date(v) },
    { field: "isActive", headerName: 'Active', type: "boolean", flex: 0.3, editable: false },
    //{ field: "tokenHash", headerName: 'Token', type: "string", flex: 2, editable: false },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <div>
          <button className="btn bg-white hover:bg-red-500 text-red-500 w-1/2 hover:text-white h-full" onClick={() => handleTokenDelete(params.row.id)}>Delete</button>
          <button className="btn bg-white hover:bg-blue-500 text-blue-500 w-1/2 hover:text-white h-full" onClick={() => navigator.clipboard.writeText(params.row.tokenHash)}>Copy</button>
        </div>
      )
    },
  ];


  return (
    <div className="flex h-full w-full">
      <LoadingErrorWrapper errorMessage={errorMessage} isLoading={isLoading}>
        <div className="flex flex-row w-full">
          <fieldset className="fieldset border-base-300 rounded-box w-xs border p-4 flex flex-col justify-between">
            <div>
              {
                detailsInEditMode
                  ? <div className="flex justify-between">
                      <button className="btn btn-error w-5/11" onClick={() => {setDetailsInEditMode(false); updateUpdateTemplateRequest(template!)}}>Cancel</button>
                      <button className="btn btn-success w-5/11" onClick={handleEdit}>Save</button>
                    </div>
                  :
                  <div className="flex flex-col">
                    <button className="btn btn-primary" onClick={() => navigator.clipboard.writeText(id!)}>Copy ID</button>
                    <button className="btn btn-accent my-2" onClick={() => setDetailsInEditMode(true)}>Edit</button>
                  </div>
              }
              <legend className="fieldset-legend">Template details</legend>

              <label className="label">Name</label>
              {detailsInEditMode ? (
                <input type="text" className="input input-primary" value={updateTemplateRequest!.name} onChange={(e) => setUpdateTemplateRequest(t => t ? {...t, name: e.target.value} : t)}/>
              ) : (
                <p className="mb-2">{template!.name}</p>
              )}

              <label className="label">Description</label>
              {detailsInEditMode ? (
                <textarea className="textarea h-50 textarea-primary" value={updateTemplateRequest!.description} onChange={(e) => setUpdateTemplateRequest(t => t ? {...t, description: e.target.value} : t)}/>
              ) : (
                <article className="prose mb-2">{template!.description}</article>
              )}

              <label className="label">Laplacian Variance Threshold</label>
              {detailsInEditMode ? (
              <div className="w-full">
                <input type="range" min={0} max={1000} value={updateTemplateRequest?.laplacianVarianceThreshold} onChange={(e) => setUpdateTemplateRequest(t => t ? {...t, laplacianVarianceThreshold: e.target.valueAsNumber} : t)} className="range w-full" step={200} />
                <div className="flex justify-between px-2.5 mt-2 text-xs">
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                </div>
                <div className="flex justify-between px-2.5 mt-2 text-xs">
                  <span>0</span>
                  <span>200</span>
                  <span>400</span>
                  <span>600</span>
                  <span>800</span>
                  <span>1000</span>
                </div>
              </div>
              ) : (
              <div className="w-full mb-2">
                <input type="range" min={0} disabled max={1000} value={template?.laplacianVarianceThreshold} className="range w-full" step={200} />
                <div className="flex justify-between px-2.5 mt-2 text-xs">
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                  <span>|</span>
                </div>
                <div className="flex justify-between px-2.5 mt-2 text-xs">
                  <span>0</span>
                  <span>200</span>
                  <span>400</span>
                  <span>600</span>
                  <span>800</span>
                  <span>1000</span>
                </div>
              </div>
              )}

              {
                detailsInEditMode ? null :
                  <>
                  <label className="label">Created At</label>
                  <p className="mb-2">{new Date(template!.createdAt).toLocaleString()}</p>

                  <label className="label">Updated At</label>
                  <p>{new Date(template!.updatedAt).toLocaleString()}</p>
                </>
              }
            </div>
            {
              detailsInEditMode ? null :
              <button className="btn btn-warning" onClick={() => navigate("schema")}>Edit Schema</button>
            }
          </fieldset>
          <div className="flex flex-col ml-5 h-full w-full">
            <div className="flex flex-row w-full grow">
              <DataTable rows={template!.rules} columns={ruleColumns} label="✅ Rules" isLoading={rulesAreLoading} processRowUpdate={handleRuleUpdate}/>
              <button className="btn btn-circle btn-soft ml-2" onClick={() => setRuleModalIsOpen(true)}>➕</button>
            </div>
            <div className="border border-gray-300 my-3" />
            <div className="flex flex-row w-full grow">
              <DataTable rows={template!.tokens} columns={tokenColumns} label="🔑 Access Tokens" isLoading={tokensAreLoading} />
              <button className="btn btn-circle btn-soft ml-2" onClick={() => setTokenModalIsOpen(true)}>➕</button>
            </div>
          </div>
        </div>
      </LoadingErrorWrapper>
      <CreateTemplateRuleModal templateId={id!} isOpen={ruleModalIsOpen} onConfirm={() => ruleModalConfirmed()} onCancel={() => setRuleModalIsOpen(false)}/>
      <CreateTemplateTokenModal templateId={id!} isOpen={tokenModalIsOpen} onConfirm={() => tokenModalConfirmed()} onCancel={() => setTokenModalIsOpen(false)}/>

    </div>
  );
};

export default TemplatePage;
