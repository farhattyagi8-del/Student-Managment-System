import {useState} from 'react';  
 

   const Navbar = ({setActivepage }) => {
    const [open, setOpen,  ] = useState(false);
    return(
        <header>

        <div className='container-1'>

            <div className='nav-grid'>

            <div className='logo'>
                <h1>Student Corner</h1>
                </div>
               
                <nav>

                    <li onClick={
                        ()=>setActivepage('personal')}><a href="#"> Personal Details</a></li>

                    
                    < li className='dropdown'> 
                   <div className='dropdown-btn' onClick={() => setOpen(!open)}><span>Academic</span>
                   <span className='icon'>{open ? '^' : 'v'}</span></div>

                     {open && (
                        <ul className='dropdown-Menu'>
                            <li onClick={()=> setActivepage('Classes')}><a href='#'>Classes</a></li>
                            <li onClick={()=> setActivepage('Teachers')}><a href="#">Teachers</a></li>
                            <li className='dropdown-item'><a href="#">Schedule</a></li>
                        </ul>
                     )}
                    </li>
                    
                    <li><a href="#about"> Subjects</a></li>
                    <li><a href="#services"> Attendence</a></li>
                    <li> <a href="#Results">Results</a></li>
                    <li> <a href="#Results">Notice</a></li>
                    <li><a href="#contact"> Dashboard</a></li>
                    

                </nav>
            </div>
            </div>

            </header>
    )
}

export default Navbar;