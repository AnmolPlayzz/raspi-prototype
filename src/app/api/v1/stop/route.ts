import { exec } from 'child_process';


export default function POST() {
  
  exec('sudo pkill arecord', (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error: ${error}`);
      return new Response(JSON.stringify({ error: 'Command execution failed', details: stderr }), {
         status: 500,
         headers: { 'Content-Type': 'application/json' },
       });
    }
    console.log(`stdout: ${stdout}`);
    console.error(`stderr: ${stderr}`);
    return new Response(JSON.stringify({
      stdout, stderr
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  })
}