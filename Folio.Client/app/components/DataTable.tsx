import { DataGrid, type GridColDef, type GridRowParams, type GridValidRowModel } from '@mui/x-data-grid'

type DataTableProps = {
  rows: any[] | undefined;
  columns: GridColDef<any>[];
  isLoading?: boolean;
  onRowClick?: (params: GridRowParams) => void;
  processRowUpdate?: (newRow: GridValidRowModel, oldRow: GridValidRowModel) => GridValidRowModel;
  label?: string;
  rowSelection?: boolean;
}


const DataTable = (props: DataTableProps) => {
  return (
    <div style={{ flex: 1, position: 'relative'}}>
        <div style={{ position: 'absolute', inset: 0 }}>
      <DataGrid
          sx={{fontFamily: '"Google Sans Flex Variable", sans-serif'}}
          loading={props.isLoading}
          rows={props.rows}
          columns={props.columns}
          autoPageSize={true}
          onRowClick={props.onRowClick}
          processRowUpdate={props.processRowUpdate}
          rowSelection={props.rowSelection ?? false}
          //density='comfortable'
          rowHeight={25}
          showToolbar={true}
          label={props.label}
      />
        </div>
    </div>
  )
}

export default DataTable;
