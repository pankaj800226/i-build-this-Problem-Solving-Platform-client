import React, { useState, forwardRef } from 'react'
import {
    EllipsisVertical, Heart, Bookmark, Send, MessageSquare,
    Terminal, X, Trash2, Smile, SendHorizonal
} from 'lucide-react'
import {
    IconButton, Avatar, Typography, Button, Dialog,
    Slide, AppBar, Toolbar, TextField, InputAdornment, Box
} from '@mui/material'
import type { TransitionProps } from '@mui/material/transitions';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { shadesOfPurple } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Assets 
import img from '../../assets/logo.jpeg'
import logo from '../../assets/fairytale.jpeg'

// --- Transitions ---
const Transition = forwardRef(function Transition(
    props: TransitionProps & { children: React.ReactElement<any, any> },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

interface PostItem {
    id: number;
    title: string;
    time: string;
    code: string;
}

const Post = () => {
    const [open, setOpen] = useState(false);

    const postData: PostItem[] = [
        {
            id: 1,
            title: "React Responsive Sidebar Logic 🚀",
            time: "2h",
            code: `<div className='flex items-center justify-between p-3 px-4'>
    <div className='flex items-center gap-3'>
        <Avatar src={img} sx={{ width: 34, height: 34, border: '1px solid #efefef' }} />
        <div className='flex items-center gap-1.5 text-left'>
            <Typography variant="body2" sx={{ fontWeight: '700' }}>neha_jii</Typography>
            <span className='text-slate-400 text-sm'>•</span>
            <Typography variant="body2" className="text-slate-500">{post.time}</Typography>
        </div>
    </div>
    <IconButton size="small"><EllipsisVertical size={20} /></IconButton>
</div>`
        },
        {
            id: 2,
            title: "How to use Tailwind Glassmorphism",
            time: "5h",
            code: `<div className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl">\n  Glass Card\n</div>`
        }
    ];

    const comments = [
        { id: 1, user: "rahul_codes", text: "Brilliant logic! This saved my day.", time: "1h" },
        { id: 2, user: "priya_dev", text: "Can we use Framer Motion for the sidebar?", time: "45m" },
        { id: 3, user: "ankit_jsx", text: "Nice one! 🚀", time: "10m" },
        { id: 4, user: "ankit_jsx", text: "Nice one! 🚀", time: "10m" },
        { id: 5, user: "ankit_jsx", text: "Nice one! 🚀", time: "10m" },
    ];

    return (
        <div className="w-full flex flex-col items-center p-2 min-h-screen bg-slate-50">
            {postData.map((post) => (
                <article key={post.id} className='w-full max-w-[600px] bg-white border border-slate-200 md:rounded-2xl mb-8 overflow-hidden shadow-sm'>
                    {/* Header */}
                    <div className='flex items-center justify-between p-3 px-4'>
                        <div className='flex items-center gap-3'>
                            <Avatar src={img} sx={{ width: 34, height: 34, border: '1px solid #efefef' }} />
                            <div className='flex items-center gap-1.5 text-left'>
                                <Typography variant="body2" sx={{ fontWeight: '700' }}>neha_jii</Typography>
                                <span className='text-slate-400 text-sm'>•</span>
                                <Typography variant="body2" className="text-slate-500">{post.time}</Typography>
                            </div>
                        </div>
                        <IconButton size="small"><EllipsisVertical size={20} /></IconButton>
                    </div>

                    {/* Code Content */}
                    <div className='px-4 pb-4 text-left'>
                        <Typography variant="body2" className='mb-3 text-slate-700 font-medium'>{post.title}</Typography>
                        <div className="bg-[#1a1b26] rounded-xl overflow-hidden border border-slate-800 shadow-inner">
                            <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-800 flex justify-between">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                                </div>
                                <Terminal size={14} className="text-slate-500" />
                            </div>

                            <SyntaxHighlighter
                                language="jsx"
                                style={shadesOfPurple}
                                customStyle={{
                                    margin: 0,
                                    padding: '20px',
                                    fontSize: '13px',
                                    lineHeight: '1.6',
                                    backgroundColor: 'transparent',
                                }}
                                codeTagProps={{
                                    style: { fontFamily: '"Fira Code", monospace' }
                                }}
                            >
                                {post.code.trim()}
                            </SyntaxHighlighter>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className='flex justify-between items-center px-4 py-1 border-t border-slate-50'>
                        <div className="flex items-center gap-1">
                            <IconButton color="inherit"><Heart size={24} className="hover:text-red-500 transition-colors" /></IconButton>
                            <IconButton color="inherit" onClick={() => setOpen(true)}>
                                <MessageSquare size={24} className="hover:text-blue-500 transition-colors" />
                            </IconButton>
                            <IconButton color="inherit"><Send size={24} className="hover:text-blue-500 transition-colors" /></IconButton>
                        </div>
                        <IconButton><Bookmark size={24} className="hover:text-yellow-600" /></IconButton>
                    </div>
                </article>
            ))}

            {/* --- Fixed Comment Dialog (Your Original Design) --- */}
            <Dialog
                fullScreen
                open={open}
                onClose={() => setOpen(false)}
                slots={{ transition: Transition }}
                slotProps={{
                    paper: {
                        sx: {
                            bgcolor: '#ffffff',
                            maxWidth: '600px',
                            margin: '0 auto',
                            backgroundImage: 'none'
                        }
                    }
                }}
            >
                <AppBar sx={{ position: 'sticky', top: 0, bgcolor: 'white', color: 'black', boxShadow: 'none', borderBottom: '1px solid #efefef' }}>
                    <Toolbar sx={{ justifyContent: 'space-between' }}>
                        <IconButton edge="start" color="inherit" onClick={() => setOpen(false)}><X /></IconButton>
                        <Typography sx={{ fontWeight: '800', fontSize: '1rem' }}>Comments</Typography>
                        <div style={{ width: 40 }} />
                    </Toolbar>
                </AppBar>

                {/* comment mapping */}
                <Box className="flex-1 overflow-y-auto p-4 pb-24 space-y-6">
                    {comments.map((c) => (
                        <div key={c.id} className="flex gap-3 group text-left">
                            <Avatar sx={{ width: 32, height: 32, bgcolor: '#4f46e5', fontSize: '14px' }}>
                                <img src={logo} alt="" className="w-10 h-10 rounded-full object-cover" />
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-baseline gap-2">
                                    <Typography variant="body2" sx={{ fontWeight: '800' }}>{c.user}</Typography>
                                    <Typography variant="caption" className="text-slate-400">{c.time}</Typography>
                                </div>
                                <Typography variant="body2" className="text-slate-700 mt-0.5">{c.text}</Typography>
                                <div className="flex gap-4 mt-1">
                                    <span className="text-[11px] font-bold text-slate-400 cursor-pointer hover:text-slate-600 transition-colors">Reply</span>
                                </div>
                            </div>
                            <IconButton size="small" className="opacity-0 group-hover:opacity-100 transition-opacity h-full">
                                <Trash2 size={20} className="text-red-400" />
                            </IconButton>
                        </div>
                    ))}
                </Box>

                {/* Fixed Input Section */}
                <Box className="fixed bottom-0 w-full max-w-[600px] bg-white border-t border-slate-100 p-4 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
                    <TextField
                        fullWidth
                        placeholder="Add a comment..."
                        variant="outlined"
                        size="small"
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Smile size={20} className="text-slate-400" />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <Button sx={{ minWidth: 'auto', fontWeight: 'bold', textTransform: 'none' }}>
                                            <SendHorizonal />
                                        </Button>
                                    </InputAdornment>
                                ),
                            }
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: '30px',
                                bgcolor: '#f8fafc',
                                fontSize: '14px',
                                "& fieldset": { border: 'none' },
                                "&:hover fieldset": { border: 'none' },
                                "&.Mui-focused fieldset": { border: '1px solid #e2e8f0' },
                            }
                        }}
                    />
                </Box>
            </Dialog>
        </div>
    );
};

export default Post;