import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js'
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js'
import {getFirestore,doc,collection,getDocFromServer,getDocsFromServer,setDoc,updateDoc,runTransaction} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js'
const firebase=initializeApp({
 apiKey:"AIzaSyCb8YIkfRdnRCuHIDo5MsdtkVSYjeYIKSc",
 authDomain:"alpine-fitness-63c67.firebaseapp.com",
 projectId:"alpine-fitness-63c67",
 storageBucket:"alpine-fitness-63c67.firebasestorage.app",
 messagingSenderId:"714900044529",
 appId:"1:714900044529:web:8534510961f74052c10750"
})
const auth=getAuth(firebase),store=getFirestore(firebase),settings=doc(store,'settings','access')
let uid
const paused=async()=>!!(await getDocFromServer(settings)).data()?.paused
window.api=async(path,body={})=>{
 if(!uid||auth.currentUser?.uid!==uid)throw Error('Account changed. Reload the page.')
 const profile=doc(store,'members',uid),planner=doc(store,'planners',uid)
 if(path==='load'){
  const email=auth.currentUser.email
  let member=(await getDocFromServer(profile)).data()
  if(!member){
   // Rules validate the role. A regular member cannot create an owner record.
   member={email,blocked:false,admin:false}
   try{await setDoc(profile,member)}catch(err){
    if(err.code!=='permission-denied')throw err
    member.admin=true
    try{await setDoc(profile,member)}catch(e){
     member=(await getDocFromServer(profile)).data()
     if(!member){if(await paused())throw Error('New registrations are paused.');throw e}
    }
   }
  }
  if(member.blocked)throw Error('Your membership is suspended.')
  const record=(await getDocFromServer(planner)).data()
  return {email,admin:member.admin,version:record?.version??0,data:record?JSON.parse(record.json):null}
 }
 if(path==='save'){
  const json=JSON.stringify(body.data)
  if(new TextEncoder().encode(json).length>=800000)throw Error('This planner has reached its storage limit.')
  return runTransaction(store,async tx=>{
   const version=(await tx.get(planner)).data()?.version??0
   if(version!==body.version)throw Error('Another device saved changes. Reload to see them.')
   tx.set(planner,{json,version:version+1})
  })
 }
 if(path==='admin'){
  if(typeof body.paused==='boolean')await setDoc(settings,{paused:body.paused})
  if(body.id)await updateDoc(doc(store,'members',body.id),{blocked:body.blocked})
  const items=await getDocsFromServer(collection(store,'members'))
  return {paused:await paused(),members:items.docs.filter(d=>d.id!==uid).map(d=>({...d.data(),id:d.id}))}
 }
}
window.logout=async()=>{await queue;if(!failed||confirm('Leave without saving local changes?'))await signOut(auth)}
const provider=new GoogleAuthProvider()
provider.setCustomParameters({prompt:'select_account'})
window.login=async button=>{
 button.disabled=true
 try{await signInWithPopup(auth,provider)}
 catch(e){notice.textContent=e.code==='auth/popup-blocked'?'Allow pop-ups and open this page in Safari or Chrome.':'Google sign-in did not finish. '+e.code;button.disabled=false}
}
onAuthStateChanged(auth,user=>{
 if(uid&&uid!==user?.uid){location.reload();return}
 notice.textContent=''
 if(user){uid=user.uid;start();return}
 app.innerHTML='<section class=welcome><h1>Alpine Fitness</h1><p>Build your weekly split, track sets and log daily steps.</p><button style="margin:24px auto;background:white;color:#222;height:48px;border:1px solid #999" onclick="login(this)">Sign in with Google</button><small>Free to join. Your planner is private. The owner can see your email and manage membership.</small></section>'
})
