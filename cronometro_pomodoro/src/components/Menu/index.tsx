import sytles from './styles.module.css'
import { HistoryIcon, SettingsIcon, HomeIcon, SunIcon } from 'lucide-react';
export function Menu(){
    return(
        <>
         <div className = {sytles.menu}>
          <a href="#" className = {sytles.menuLink}>
            < HistoryIcon />
          </a>               
        </div>
        </>
    );
}