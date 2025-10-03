import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

const MainTable = (props: any) => {
    const title = props.title || 'tabella';
    const data = [
        { id: 1, name: 'Mario Rossi', email: 'mario.rossi@example.com', ref: props.title },
        { id: 2, name: 'Luca Bianchi', email: 'luca.bianchi@example.com', ref: props.title },
    ];

    return (
        <div className="table-wrapper" >
            <p>{title}</p>
            <DataTable value={data} >
                <Column field="id" header="ID" > </Column>
                < Column field="name" header="Name" > </Column>
                < Column field="email" header="Email" > </Column>
                < Column field="ref" header="Riferimento" > </Column>
            </DataTable>
        </div>
    );
};

export default MainTable;
