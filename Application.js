/* 
"module.exports" / "export default" is not needed.
browser version of babel do all the work for us.
*/
function Application({ entryPoints }) {
      const [currentApp, setCurrentApp] = React.useState("");
      
      return (
        <div className="container">
            <div className="row">
                  <div className="col">
                        <a href="https://github.com/dirkarnez/airport">dirkarnez/airport</a>
                  </div>
            </div>
            
          <div className="row">
            <div className="col-sm-4">
                  <h3>Common</h3>
                  <a href="https://www.goethe.de/prj/dfd/en/index.cfm">Learn German</a><br/>
                  <a href="https://outlook.office365.com/owa/calendar/IEMakerLabSelfserviceBooking3DPrinterSmall@polyuit.onmicrosoft.com/bookings/">3D printing</a><br/>  
                  <a href="https://alumportal.polyu.edu.hk/enus">PolyU Alumni Portal</a><br/>
                  <a href="https://idportal.polyu.edu.hk/">IdPortal</a><br/>
                  <a href="https://webcammictest.com/">Webcam test - Check camera online</a><br/>
                  <a href="https://mic-test.com/">Mic Test | Mic Test</a><br/>                    
                  <a href="https://booking3.lib.polyu.edu.hk/login">iBooking</a><br/>
                  <a href="https://ftp.ee.polyu.edu.hk/Student/Login">EEE Student Intranet</a><br/>
                  <a href="https://appserver.eie.polyu.edu.hk/student-intranet/">EIE Student Intranet</a><br/>
                  <a href="https://www.polyu.edu.hk/campus-map/">Hong Kong Polytechnic University Campus Map</a><br/>
                  <a href="https://www.polyu.edu.hk/wgils/roomsearch.php">PolyU| Working Group on Innovative Learning Spaces - Classroom Search</a><br/>
                  { /* <a href="https://ilearningx.huawei.com/portal/micro/course-v1:HuaweiX+EBG2020NCHW1100015+microcourse/about?blockID=85fed4a9ea3344f99f1e5e7d3fabca83">Huawei ICT Competition 2021-2022—Cloud Track (19081126d, 35234772)</a><br/> */ }
                  <a href="https://vdesk.polyu.edu.hk/RDWeb/Pages/en-US/login.aspx">vdesk</a><br/>
                  <a href="https://puuds.polyu.edu.hk/uds/page/services">uds</a><br/>
                  <a href="https://www.polyu.edu.hk/its/orientation/NewStudent/vscc.php">vscc</a><br/>
                  <a href="https://ptps-fo.polyu.edu.hk/ptpsauth">Part-time Payment System</a><br/>
                  <a href="https://pvrp-sao.polyu.edu.hk/student/login">Job Seeker Login | PolyU VRP</a><br/>
                  <a href="https://www.polyu.edu.hk/cfso/docdrive/_sso/services/both/lostandfound.html">Lost property</a><br/>
                  <a href="https://www.aha-music.com/identify-songs-music-recognition-online">Identify Songs Online - Music Recognition Online</a><br/>
                  <a href="https://www.hangseng.com/zh-hk/security">eBanking</a><br/>
                  <a href="https://forms.office.com/r/FfhfP3X6E1">IC Facilities Booking Request (HSC)</a><br/>
{ /*    
                  <hr/>
                  <div>
                        <a href="https://www.bmf.edu.hk/">佛教茂峰法師紀念中學</a><br/>
                        <a href="https://maps.app.goo.gl/yPqhY2ZaQwGQfDth9">Map</a><br/>
                        <a href="https://bit.ly/43k3scg6">materials</a>
                  </div>
                  <br/>
                  <div>
                        <a href="https://www.ymtcps.edu.hk/">油⿇地天主教小學</a><br/>
                        <a href="https://maps.app.goo.gl/nS2XUkMCAoY2AGwC9">Map</a><br/>
                        <a href="https://bit.ly/43DoGGa">materials</a>
                  </div>
*/ }            
            </div>
            <div className="col-sm-8">
                  <h3>Courses</h3>
                  <a href="https://github.com/dirkarnez/EIE3331">EIE3331 Communication Fundamental</a><a
                      href="https://learn.polyu.edu.hk/ultra/courses/_126153_1/cl/outline"><img className="bb"
                        src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
                  <a href="https://github.com/dirkarnez/AMA2104">AMA2104 Integrated Project</a><a
                      href="https://learn.polyu.edu.hk/ultra/courses/_125016_1/cl/outline"><img className="bb"
                        src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
                  <a href="https://github.com/dirkarnez/EIE3105">EIE3105 Integrated Project</a><a
                      href="https://learn.polyu.edu.hk/ultra/courses/_126144_1/cl/outline"><img className="bb"
                        src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a>
                  <ul>
                  <li><a href="https://learn.polyu.edu.hk/ultra/courses/_126156_1/cl/outline" target="_blank">EIE3373</a></li>
                  </ul>
               <hr />
              <a href="https://github.com/dirkarnez/EIE3105">EIE3105 Integrated Project</a><a
                      href="https://learn.polyu.edu.hk/ultra/courses/_93112_1/cl/outline"><img className="bb"
                        src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
             <a href="https://github.com/dirkarnez/EIE3100">EIE3100 Analogue Circuit Fundamentals</a><a
                            href="https://learn.polyu.edu.hk/ultra/courses/_93109_1/cl/outline"><img className="bb"
                              src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <a href="https://github.com/dirkarnez/EIE4433">EIE4433 Honours Project</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_93133_1/cl/outline"><img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a>
              <ul>
                <li><a href="https://www.turnitin.com/login_page.asp">turnitin, school ac and pw, "42470 202122S1 Start"</a>
                </li>
              </ul>
              <a href="https://github.com/dirkarnez/EIE3333">EIE3333 Data And Computer Communications </a><a
                      href="https://learn.polyu.edu.hk/ultra/courses//cl/outline"><img className="bb"
                        src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <a href="https://github.com/dirkarnez/EIE3312">EIE3312 Linear Systems</a><a
                      href="https://learn.polyu.edu.hk/ultra/courses//cl/outline"><img className="bb"
                        src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
            <hr />
             <a href="https://github.com/dirkarnez/AMA2104">AMA2104 Probability and Engineering Statistics</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_96485_1/cl/outline">
                <img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a>
              <ul>
                <li><a href="https://dirkarnez.github.io/math-cheatsheet/">math-cheatsheet</a></li>
                <li><a href="https://github.com/dirkarnez/AMA2104-playground">AMA2104-playground</a></li>
              </ul>
              <a href="https://github.com/dirkarnez/EIE3331">EIE3331 Communication Fundamentals</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_96553_1/cl/outline">
                <img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a>
              <ul>
                <li><a href="https://dirkarnez.github.io/telecommunication-cheatsheet/">telecommunication-cheatsheet</a></li>
              </ul>
             <a href="https://github.com/dirkarnez/EIE4413">EIE4413 Digital Signal Processing</a><a
                href="https://learn.polyu.edu.hk/ultra/courses//cl/outline">
                <img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a>
            <hr />
              <a href="https://github.com/dirkarnez/EIE3100">EIE2102 Basic Electronics</a>
              <a href="https://teams.microsoft.com/_?culture=zh-hk&country=HK&lm=deeplink&lmsrc=homePageWeb&cmpid=WebSignIn#/school/files/General?threadId=19:KGkcYY8WSyx5wI-WwHwIYg6is1-9OvPWshAcIrUDIy01@thread.tacv2&ctx=channel&rootfolder=%252Fsites%252FEIE2102_20212_A%252FShared%2520Documents%252FGeneral%252FRecordings%252FView%2520Only">
                <img className="bb" src="https://statics.teams.cdn.office.net/hashed/favicon/prod/favicon-9e2b8f1.ico"></img></a><br/>
              <a href="https://github.com/dirkarnez/EIE3112">EIE3112 Database System</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_96549_1/cl/outline">
                <img
                  className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico">
                </img>
              </a>
              <ul>
                <li><a href="https://github.com/dirkarnez/mariadb-playground">mariadb-playground</a></li>
              </ul>
              <a href="https://github.com/dirkarnez/CLC3241P">CLC3241P Professional Communication in Chinese</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_98891_1/cl/outline">
                <img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <a href="https://github.com/dirkarnez/IC382">IC382 Multidisciplinary Manufacturing Project</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_93077_1/cl/outline">
                <img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a>
              <ul>
                <li><a
                  href="https://connectpolyu-my.sharepoint.com/personal/19080007d_connect_polyu_hk/_layouts/15/onedrive.aspx?id=%2Fpersonal%2F19080007d%5Fconnect%5Fpolyu%5Fhk%2FDocuments%2FIC382%5FA05&ct=1630346214532&or=OWA%2DNT&cid=e6244f05%2Df02b%2D03ab%2De756%2Ddb3912fa8d27&originalPath=aHR0cHM6Ly9jb25uZWN0cG9seXUtbXkuc2hhcmVwb2ludC5jb20vOmY6L2cvcGVyc29uYWwvMTkwODAwMDdkX2Nvbm5lY3RfcG9seXVfaGsvRW1hQndoWWgyanRFZ25sd0NyRmYtbFVCTml4TGNFcHR4S2tQTDdkTTlEMTVaQT9ydGltZT1KWDZyamQ5cjJVZw">SharePoint</a>
                </li>
              </ul>
              <a href="https://github.com/dirkarnez/TM1114">IC2114_TM1114 Engineering Drawing for EIE</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_98099_1/cl/outline"><img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <a href="https://github.com/dirkarnez/TM1115">IC2114_TM1115 Introduction of Embedded System</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_98109_1/cl/outline"><img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <hr />
              <a href="https://github.com/dirkarnez/AF3625">AF3625 Engineering Economics</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_94224_1/cl/outline"><img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <ul>
                <li><a href="https://dirkarnez.github.io/economics-cheatsheet/">dirkarnez.github.io/economics-cheatsheet</a>
                </li>
              </ul>
              <a href="https://github.com/dirkarnez/ENG3004">ENG3004 Society and the Engineer</a><a
                href="https://learn.polyu.edu.hk/ultra/courses/_93687_1/cl/outline"><img className="bb"
                  src="https://learn-ap-southeast-1-prod-fleet02-xythos.content.blackboardcdn.com/favicon.ico"></img></a><br/>
              <ul>
                <li><a href="https://drive.google.com/drive/folders/1St1UaDbiRAP_-NZcxLb6rp6Wuaxfxwhq">Folder - Google Drive</a></li>
              </ul>
            </div>
          </div>
          <br/>
          <div className="row">
            <div className="col">
              <div className="zxing-header">
                <h1><img alt="" id="icon" src="https://zxing.org/w/zxing-icon.png"></img>ZXing Decoder Online</h1>
              </div>
              <form className="form-inline" encType="multipart/form-data" method="post" action="https://zxing.org/w/decode">
                <div className="form-group">
                  <input className="form-control" id="f" name="f" type="file" capture="user"/>
                </div>
                <input type="submit" className="btn btn-primary" />
              </form>
            </div>
          </div>

          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <Authenticator/>
                  </div>
            </div>
          </div>

          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <SumDurations/>
                  </div>
            </div>
          </div>
                        
          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <OnlineDocViewer/>
                  </div>
            </div>
          </div>

           <br/>    
                <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <Netvigator/>
                  </div>
            </div>
          </div>
      
            <br/>         

          <div className="row">
            <div className="col">
                  <Name/>
            </div>
          </div>
      
      <br/>
                        
          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <CommonChineseWordsICannotType/>
                  </div>
            </div>
          </div>    
                        
            <br/>         

                        
          <div className="row">
            <div className="col">
                  <CommonEmojis/>
            </div>
          </div>
 
                        
          <br/>

          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <ASCIILookup/>
                  </div>
            </div>
          </div>
      
          <br/>  

          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <RichestBillionairesCalculator/>
                  </div>
            </div>
          </div>
      
          <br/>

          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <OnScreenRuler/>
                  </div>
            </div>
          </div>
                        
          <br/>  
                        
          <div className="row">
            <div className="col">
                  <div style={{border: "solid", padding: "1rem"}}>
                        <RepoNameNormalizer/>
                  </div>
            </div>
          </div>
 
                        
          <br/>  
                        
          <div className="row">
            <div className="col" id="whatsapp">
              <img src="https://static.xx.fbcdn.net/rsrc.php/yz/r/lOol7j-zq4u.svg"></img>&nbsp;&nbsp;Chat on WhatsApp
              <br/>
              <br/>
              <form
                onSubmit={() => {
                  window.open(`https://api.whatsapp.com/send?phone=852${document.getElementById('tel-input').value}`, '_blank');
                  return false;
                }}
                action="" method="post">
                <div className="form-group">
                  <input className="form-control" id="tel-input" type="text" />
                </div>
                <input className="btn btn-primary" id="whatsapp-button" type="submit" value="Submit" />
              </form>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <a href="https://dirkarnez.github.io/cpk-automated/">cpk-automated</a><br/>
              <a href="https://dirkarnez.github.io/music-notation-cheatsheet/">Music Notation Cheatsheet</a><br/>
              <a href="https://dirkarnez.github.io/responsive-viewport">Responsive Viewport</a><br/>
              <a href="https://dirkarnez.github.io/filetype-detecter">filetype-detecter</a><br/>
              <a href="https://dirkarnez.github.io/webcam-playground">webcam-playground</a><br/>
              <a href="https://dirkarnez.github.io/git-script-generator">git-script-generator</a><br/>
              <a href="https://dirkarnez.github.io/gl-matrix-playground">gl-matrix-playground</a><br/>
              <a href="https://dirkarnez.github.io/json-repl">json-repl</a><br/>
              <a href="https://dirkarnez.github.io/html-repl">html-repl</a><br/>
              <a href="https://dirkarnez.github.io/githubjs-wrapper">githubjs-wrapper</a><br/>
              <a href="https://dirkarnez.github.io/github-forms">github-forms</a><br/>
              <a href="https://dirkarnez.github.io/spotify-playlist-exporter">spotify-playlist-exporter</a><br/>
              <a href="https://dirkarnez.github.io/primrose-playground">primrose-playground</a><br/>
              <a href="https://dirkarnez.github.io/web-compiler">Web Compiler</a><br/>
              <a href="https://dirkarnez.github.io/printing-units-calculator">Printing Units Calculator</a><br/>
              <a href="https://github.com/dirkarnez/chrome-extension-manifest-converter">chrome-extension-manifest-converter</a><br/>
              <a href="https://connect.raspberrypi.com/sign-in">Sign in with your Raspberry Pi ID – Raspberry Pi Connect</a><br/>
              <a href="https://connect.raspberrypi.com/devices">Personal devices – Raspberry Pi Connect</a>
            </div>
            <div className="col">
                  <a href="https://dirkarnez.github.io/indexed-images-to-pdf/">dirkarnez/indexed-images-to-pdf</a><br/>
                  <a href="https://dirkarnez.github.io/complex-number-calculator/">dirkarnez/complex-number-calculator</a><br/>
                  <a href="https://dirkarnez.github.io/telecommunication-cheatsheet/">dirkarnez/telecommunication-cheatsheet</a><br/>
                  <a href="https://dirkarnez.github.io/math.js-playground/">dirkarnez/math.js-playground</a><br/>
                  <a href="https://dirkarnez.github.io/complex-number-plot/">dirkarnez/complex-number-plot</a><br/>
                  <a href="https://dirkarnez.github.io/statistics-playground/">dirkarnez/statistics-playground</a><br/>
                  <a href="https://github.com/dirkarnez/internal-statistics-cheatsheet">dirkarnez/internal-statistics-cheatsheet</a><br/>
                  <a href="https://matplotlib.online/project?id=0">matplotlib.online | Create online plots with python and matplotlib</a><br/>
                  <a href="https://dirkarnez.github.io/eecircuit-engine-playground">dirkarnez/eecircuit-engine-playground</a><br/>
                  <a href="https://baseconvert.com/">Base Convert: the simple floating point base calculator</a><br/>
                  <a href="https://dirkarnez.github.io/calculus-calculator">dirkarnez/calculus-calculator</a><br/>
                  <a href="https://dirkarnez.github.io/convolution-calculator/">dirkarnez/convolution-calculator</a><br/>
                  <a href="https://dirkarnez.github.io/permutation-combination-calculator/">dirkarnez/permutation-combination-calculator</a><br/>
                  <a href="https://www.instagram.com/p/DOYhQTuiSkO/">Euler's Formula | Instagram</a><br/>
                  <a href="https://github.com/dirkarnez/stirlingpdf-action">dirkarnez/stirlingpdf-action</a><br/>
                  <a href="https://www.youtube.com/playlist?list=PLlpWU0XxPDVh9awne-EtX6dl1PAblzZJf" target="_blank">PolyU SAO Mindfulness - YouTube</a>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <label htmlFor="github-auth">GitHub Auth:</label>
              <input type="text" id="github-auth" defaultValue={Cookies.get(window.key) || ""} style={{ width: "100%" }}
                onChange={() => {
                  Cookies.set(window.key, event.target.value);
                }} /><br/>
              <a href="https://github.com/dirkarnez/rocket/blob/main/setup.cmd">setup.cmd</a>
              <br/>
                {
                      !!window.decrypted && (
                      <button 
                            className="btn btn-primary"
                            style={{ wordBreak: "break-all", width: "100%" }}
                            onClick={() => {  
                            navigator.clipboard
                                  .writeText(window.decrypted)
                                  .then(() => alert("Copied!"))
                                  .catch(e => { alert("Cannot copy!") }) 
                            }}>Copy "{window.decrypted}"</button>
                      )
                  }
            </div>
          </div>
          <br/>
             {entryPoints.map(entryPoint => (
              <div>
                        <input type="radio" 
                              id={entryPoint}
                              name="private_app"
                              value={entryPoint}
                              onChange={e => { setCurrentApp(event.target.value) }}
                              checked={currentApp === entryPoint}/>
                        <label for={entryPoint} style={{paddingLeft: "10px"}}>{entryPoint}</label>
                </div>
              ))}
            <br/>
            {entryPoints.map(entryPoint => {
                  const App = window[entryPoint];
                  return App && currentApp === entryPoint && (
                        <div style={{border: "solid", padding: "1rem"}}>
                             <App/>
                        </div>
                  )
            })}
          <br/>
          <br/>
          <div className="row">
                <div className="col">
                  <iframe
                    src="https://calendar.google.com/calendar/embed?height=1000&wkst=1&bgcolor=%23ffffff&ctz=Asia%2FShanghai&showNav=0&showTitle=0&showCalendars=1&showPrint=0&showDate=1&mode=WEEK&src=c21hbGxkaXJrYWxleEBnbWFpbC5jb20&src=ZW4uaG9uZ19rb25nI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%238E24AA&color=%237986CB"
                    style={{ borderWidth: 0 }} frameBorder={0} scrolling={"no"}></iframe>
            </div>
          </div>
        <div className="row">
            <div className="col">
                  <a href="https://polyuit.sharepoint.com/:x:/r/sites/Grp_ITS_ITSLearningandTeaching/Shared%20Documents/General/Student%20Helper/2025-2026/Student%20Helper%20Roster2025-2026.xlsx?d=wa11eaaff7ac44cd0ad2d6be73f47c5ab&e=4%3a168a37eaed3b4fd7a002ff2ad14240b6&sharingv2=true&fromShare=true&at=9" target="_blank">Direct Link</a><br/>
                  <iframe style={{ borderWidth: 0 }} frameBorder={0} scrolling={"no"} src="https://polyuit.sharepoint.com/sites/Grp_ITS_ITSLearningandTeaching/_layouts/15/Doc.aspx?sourcedoc={a11eaaff-7ac4-4cd0-ad2d-6be73f47c5ab}&action=embedview&wdAllowInteractivity=False&wdHideGridlines=True&wdHideHeaders=True&wdDownloadButton=True&wdInConfigurator=True&wdInConfigurator=True"></iframe>
            </div>
          </div>
        </div>
      )
    }
