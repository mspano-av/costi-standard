import { TabView, TabPanel } from 'primereact/tabview';
import MainTable from './table';

function Tabs() {
    const tabnames = ["tab1", "tab2", "tab3"]
    return (
        <div className="tab-wrapper" >
            <TabView>
                {tabnames.map((n) =>
                    <TabPanel header={n} key={n} closable>
                        <MainTable title={n} />
                    </TabPanel>
                )}
            </TabView>
        </div>
    );
}

export default Tabs;
