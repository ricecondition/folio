import { SchemaBuilder, type JsonSchema } from "jsonjoy-builder";
import { useState, type ChangeEvent } from "react";
import "jsonjoy-builder/styles.css";
import parseSchemaService from "~/api/parseSchemaService";
import type { PostTemplateRequest } from "~/types/PostTemplateRequest";
import { postTemplateService } from "~/api/postTemplateService";
import type { Template } from "~/types/Template";
import { useNavigate } from "react-router";


type CompliantJsonSchema = {
  type: string;
  properties: object
};

const TemplateCreatePage = () => {

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [comment, setComment] = useState<string>("");

  const emptySchema: CompliantJsonSchema = {
    type: "object",
    properties: {},
  };

  const [schema, setSchema] = useState<JsonSchema>(emptySchema as JsonSchema);

  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [laplacianVarianceThreshold, setLaplacianVarianceThreshold] = useState<number>(800);

  const callParserAgent = async (e: ChangeEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const payload = await parseSchemaService(comment, file!);
      setSchema(payload);
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: ChangeEvent) => {
    e.preventDefault();

    if (Object.keys((schema as CompliantJsonSchema).properties).length == 0){
      alert("Schema is required");
      return
    }

    const payload = { name, description, laplacianVarianceThreshold, schema, rules: [] } as PostTemplateRequest;
    try {
      setIsLoading(true);
      const template: Template = await postTemplateService(payload);
      navigate(`/templates/${template.id}`);
    }
    catch (error) {
      setErrorMessage((error as Error).message);
    }
  };

  return (

    <div className="flex h-full justify-between overflow-hidden">
      <SchemaBuilder className="min-w-3/12" value={schema} onChange={setSchema} />
      <div className="flex flex-col max-w-4/12 mx-5 min-h-0">
        <form onSubmit={callParserAgent} className="flex flex-col flex-1 min-h-0">
          <h1 className="text-md font-semibold">Parsing Agent ✨</h1>
          <p className="font-extralight">Upload a document, I will parse the schema for you! Guide me with your comments for customization</p>
          <input required className="file-input file-input-primary file-input-sm my-5" type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <div className="flex flex-col flex-1 min-h-0">
            <h1 className="text-xs text-gray-700 mb-2">Customization and Guidance Comments</h1>
            <textarea className="textarea textarea-primary textarea-md flex-1 min-h-0 w-full outline-none" value={comment} onChange={(e) => setComment(e.target.value)} />
            {
              errorMessage && <div className="my-3 p-2 border-3 border-red-400 bg-red-600 rounded-lg">
                <h1 className="text-white text-sm" >An error was encountered</h1>
                <h1 className="text-white text-xs">{errorMessage}</h1>
              </div>
            }
            {
              isLoading ?
                <div className="flex my-2 justify-start items-center">
                  <span className="loading loading-dots loading-md mr-3"></span>
                  <h1>Agent thinking</h1>
                </div> :
                <button type="submit" className="btn btn-primary btn-sm my-2">Run ✨</button>
            }
          </div>
        </form>
        <form className="border-t border-gray-400 pt-5" onSubmit={handleSave}>
          <h1 className="font-extralight">Done with the schema? Give it a name and description, and save it.</h1>
          <label className="text-xs text-gray-700 mb-2">Name</label>
          <input required className="input w-full outline-none input-sm input-primary" type="text" value={name} onChange={(e) => setName(e.target.value)} />
          <label className="text-xs text-gray-700 mb-2">Description <h1 className="inline text-xs  text-gray-400">(optional)</h1></label>
          <textarea className="textarea w-full outline-none textarea-sm textarea-primary" value={description} onChange={(e) => setDescription(e.target.value)} />
          
          <div className="w-full">
            <label className="text-xs text-gray-700 mb-2">Laplacian Variance Threshold</label>
            <input type="range" min={0} max={1000} value={laplacianVarianceThreshold} onChange={(e) => setLaplacianVarianceThreshold(e.target.valueAsNumber)} className="range w-full" step={200} />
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
          <button type="submit" className="btn btn-success w-full mt-3">Save</button>
        </form>
      </div>
    </div>
  )
}

export default TemplateCreatePage;
