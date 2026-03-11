import sytles from './styles.module.css'
import { TimerIcon } from 'lucide-react';
export function Logo(){
    return(
        <>
         <div className = {sytles.logo}>
          <a href="#" className = {sytles.logoLink}>
            < TimerIcon />
            <span>Cronometro</span>
          </a>               
        </div>
        </>
    );
}