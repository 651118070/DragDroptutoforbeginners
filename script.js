const right=document.querySelector('.right');
const left=document.querySelector('.left');
const right1=document.querySelector('.right-1');
const lists=document.querySelectorAll('.draggable');
lists.forEach(list=>{
    list.addEventListener('dragstart',(e)=>{
        let selected=e.target;
        right.addEventListener('dragover',(e)=>{
            e.preventDefault();
        });
        right.addEventListener('drop',()=>{
            right.appendChild(selected);
            selected=null;
        });
        left.addEventListener('dragover',(e)=>{
            e.preventDefault();

        });
        left.addEventListener('drop',()=>{
            left.appendChild(selected);
            selected=null;

        })
        right1.addEventListener('dragover',(e)=>{
            e.preventDefault();
        });
        right1.addEventListener('drop',()=>{
            right1.appendChild(selected);
            selected=null;
        });

    });
})
