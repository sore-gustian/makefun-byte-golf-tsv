f=require('fs');({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);i=f.readdirSync(I)[0];
f.writeFileSync(`${O}/${i.slice(0,-2)}out`,(f.readFileSync(I+'/'+i)+'').trimEnd().split`\n`.map(x=>[x.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,'0')),x]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1]).join`\n`+'\n')
