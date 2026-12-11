import { useAuth } from '../../contexts/AuthContext'
import { SettingsCard } from '../../shared/ui'
import { useNavPrefs, writeNavPrefs } from '../../shell/navPrefs'
import { RESET_TREE } from '../../shell/navigationSchema'
export default function NavigationSection(){
 const userId=useAuth().user?.user_id
 const {collapsed,iconsOnly}=useNavPrefs(userId)
 const compact=collapsed||iconsOnly
 return <><SettingsCard title="Cây điều hướng" desc="Ba khung chính có vị trí cố định. Mở các nhóm để truy cập màn hình.">
 <div className="lim-seg" role="group" aria-label="Bố cục điều hướng"><button type="button" aria-pressed={!compact} onClick={()=>writeNavPrefs(userId,{layout:'vertical',collapsed:false,iconsOnly:false})}>Biểu tượng và chữ</button><button type="button" aria-pressed={compact} onClick={()=>writeNavPrefs(userId,{layout:'vertical',collapsed:true,iconsOnly:false})}>Chỉ biểu tượng</button></div></SettingsCard>
 <SettingsCard title="Trạng thái thư mục" desc="Trạng thái nhóm được lưu trên thiết bị; mở tự động nhóm của trang hiện tại.">
 <button className="btn" type="button" onClick={()=>window.dispatchEvent(new Event(RESET_TREE))}>Đặt lại thư mục đang mở</button></SettingsCard></>
}
