# Minimal newc cpio reader/writer (enough for Linux initramfs images).
import gzip, sys
def read(data):
    out=[];p=0
    while True:
        h=data[p:p+110]
        if h[:6] not in (b'070701',b'070702'): raise ValueError('bad magic at %d'%p)
        f=[int(h[6+8*i:14+8*i],16) for i in range(13)]
        ino,mode,uid,gid,nlink,mtime,size,dmaj,dmin,rmaj,rmin,nsz,chk=f
        p+=110;name=data[p:p+nsz-1].decode();p+=nsz;p=(p+3)&~3
        body=data[p:p+size];p+=size;p=(p+3)&~3
        if name=='TRAILER!!!':break
        out.append(dict(ino=ino,mode=mode,uid=uid,gid=gid,nlink=nlink,mtime=mtime,dmaj=dmaj,dmin=dmin,rmaj=rmaj,rmin=rmin,name=name,body=body))
    return out
def write(entries):
    b=bytearray()
    def pad():
        while len(b)%4:b.append(0)
    for e in entries+[dict(ino=0,mode=0,uid=0,gid=0,nlink=1,mtime=0,dmaj=0,dmin=0,rmaj=0,rmin=0,name='TRAILER!!!',body=b'')]:
        nm=e['name'].encode()+b'\0'
        f=[e['ino'],e['mode'],e['uid'],e['gid'],e['nlink'],e['mtime'],len(e['body']),e['dmaj'],e['dmin'],e['rmaj'],e['rmin'],len(nm),0]
        b+=b'070701'+b''.join(b'%08X'%x for x in f)+nm;pad();b+=e['body'];pad()
    return bytes(b)
