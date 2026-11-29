import { Autocomplete, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { postRuleService } from '~/api/postRuleService';
import { postTokenService } from '~/api/postTokenService';
import ErrorDisplay from '~/components/ErrorDisplay';
import Spinner from '~/components/Spinner';
import type { PostRuleRequest } from '~/types/PostRuleRequest';
import type { PostTemplateTokenRequest } from '~/types/PostTemplateTokenRequest';

interface CreateTemplateTokenModalProps {
  templateId: string;
  isOpen: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}



export const CreateTemplateTokenModal: React.FC<CreateTemplateTokenModalProps> = ({
  templateId,
  isOpen,
  onConfirm,
  onCancel,
}) => {

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [name, setName] = useState<string>('');


    const handleAdd = async () => {
      try{
        setIsLoading(true);
        const payload: PostTemplateTokenRequest = {name};
        const res = await postTokenService(templateId, payload);
        await onConfirm();
        setName('');
      } catch (error) {
        setErrorMessage((error as Error).message);
      } finally {
        setIsLoading(false);
      }
    }

  if (!isOpen) return null;

  return (
    <div className="modal modal-open modal-bottom sm:modal-middle" role="dialog">
      <div className="modal-box max-w-full md:w-md">
        <h3 className="text-lg font-bold">Create a new access token</h3>

        {
            errorMessage !== null ? <ErrorDisplay message={errorMessage} setMessage={setErrorMessage}/> :
            isLoading ? <Spinner message={''}/> :

            <div className="modal-action">
              <form onSubmit={handleAdd} className='flex flex-col items-center w-full'>
                  <fieldset className="fieldset w-full">
                    <div className='flex flex-row w-full justify-between'>
                      <legend className='fieldset-legend'>Name</legend>
                      <span className='tooltip tooltip-left' data-tip="A unique name for the token">🛈</span>
                    </div>
                    <input type="text" placeholder='example: "Unilever DN France"' className="input w-full" value={name} onChange={(e) => setName(e.target.value)} required />
                  </fieldset>
                  <div className='w-full flex flex-row mt-5 justify-end'>
                      <button type="button" className="btn btn-ghost mr-4" onClick={onCancel}>Cancel</button>
                      <button type="submit" className='btn bg-blue-600 text-white'>Add</button>
                  </div>
              </form>
            </div>
        }

      </div>

      <div className="modal-backdrop" onClick={onCancel}>
        <button type="button" className="cursor-default">close</button>
      </div>
    </div>
  );
};
