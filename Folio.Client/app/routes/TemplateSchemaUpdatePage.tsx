import { SchemaBuilder, type JsonSchema } from 'jsonjoy-builder';
import React, { useEffect, useState, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router';
import parseSchemaService from '~/api/parseSchemaService';
import "jsonjoy-builder/styles.css";
import { getTemplateSchemaService } from '~/api/getTemplateSchemaService';
import LoadingErrorWrapper from '~/wrappers/LoadingErrorWrapper';
import type { SchemaWrapper } from '~/types/SchemaWrapper';
import { patchTemplateSchemaService } from '~/api/patchTemplateSchemaService';

type CompliantJsonSchema = {
    type: string;
    properties: object
};

const TemplateSchemaUpdatePage = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [agentIsThinking, setAgentIsThinking] = useState<boolean>(false);
  const [agentErrorMessage, setAgentErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [comment, setComment] = useState<string>("");

  const emptySchema: CompliantJsonSchema = {
    type: "object",
    properties: {},
  };

  const [schema, setSchema] = useState<JsonSchema>(emptySchema as JsonSchema);

  useEffect(() => {
    onPageLoad();
  }, []);


  const onPageLoad = async () => {
    setIsLoading(true);
    try {
      const payload = await getTemplateSchemaService(id!);;
      setSchema(payload.schema as JsonSchema);
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };


  const callParserAgent = async (e: ChangeEvent) => {
    e.preventDefault();
    setAgentIsThinking(true);
    setAgentErrorMessage(null);
    try {
      const payload = await parseSchemaService(comment, file!);
      setSchema(payload);
    } catch (error) {
      setAgentErrorMessage((error as Error).message);
    } finally {
      setAgentIsThinking(false);
    }
  };

  const handleSave = async () => {

    if (Object.keys((schema as CompliantJsonSchema).properties).length == 0){
      alert("Schema is required");
      return
    }

    const payload = { schema } as SchemaWrapper;
    try {
      setIsLoading(true);
      await patchTemplateSchemaService(id!, payload);
      navigate(`/templates/${id}`);
    }
    catch (error) {
      setErrorMessage((error as Error).message);
    }
  };


    return (
      <LoadingErrorWrapper isLoading={isLoading} errorMessage={errorMessage}>
        <div className="flex h-full justify-between overflow-hidden">
          <SchemaBuilder className="min-w-3/12" value={schema} onChange={setSchema} />

          <div className="flex flex-col max-w-4/12 mx-5 min-h-0">
            {/* Form stretches to fill space above the Save button */}
            <form onSubmit={callParserAgent} className="flex flex-col flex-1 min-h-0">
              <h1 className="text-md font-semibold shrink-0">Parsing Agent ✨</h1>
              <p className="font-extralight shrink-0">
                Upload a document, I will parse the schema for you! Guide me with your comments for customization
              </p>
              <input
                required
                className="file-input file-input-primary file-input-sm my-5 shrink-0"
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />

              <div className="flex flex-col flex-1 min-h-0">
                <label htmlFor="guidance-comment" className="text-xs text-gray-700 mb-2 shrink-0">
                  Customization and Guidance Comments
                </label>

                <textarea
                  id="guidance-comment"
                  className="textarea textarea-primary textarea-md flex-1 min-h-0 w-full outline-none resize-none"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />

                {agentErrorMessage && (
                  <div className="my-3 p-2 border-3 border-red-400 bg-red-600 rounded-lg shrink-0">
                    <h1 className="text-white text-sm">An error was encountered</h1>
                    <h1 className="text-white text-xs">{agentErrorMessage}</h1>
                  </div>
                )}

                {agentIsThinking ? (
                  <div className="flex my-2 justify-start items-center shrink-0">
                    <span className="loading loading-dots loading-md mr-3"></span>
                    <h1>Agent thinking</h1>
                  </div>
                ) : (
                  <button type="submit" className="btn btn-primary btn-sm my-2 shrink-0">
                    Run ✨
                  </button>
                )}
              </div>
            </form>
            <div className='flex flex-row'>
                <button onClick={() => navigate(`/templates/${id}`)} className="btn btn-danger flex-1 mt-3 mx-1 shrink-0">
                Cancel
                </button>
                <button onClick={handleSave} className="btn btn-success flex-1 mt-3 mx-1 shrink-0">
                Save
                </button>
            </div>
          </div>
        </div>        
      </LoadingErrorWrapper>
    )
}

export default TemplateSchemaUpdatePage;