import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings, X, Plus, Trash2, Edit2, Image, Calendar, Upload, Check } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const IMAGE_BASE_URL = API_BASE_URL.replace('/api', '');

const AdminPanel = ({ onRefreshData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('memories');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthorised, setIsAuthorised] = useState(false);
  const [error, setError] = useState('');
  
  // Data lists
  const [memories, setMemories] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [secretPhotos, setSecretPhotos] = useState([]);

  // Forms states
  const [memoryForm, setMemoryForm] = useState({ id: null, title: '', description: '', year: '', imageFile: null });
  const [photoForm, setPhotoForm] = useState({ caption: '', imageFile: null, isSecret: false });
  const [secretForm, setSecretForm] = useState({ imageFile: null });
  
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const refreshLists = async () => {
    try {
      const memRes = await axios.get(`${API_BASE_URL}/memories`);
      setMemories(memRes.data);

      const phRes = await axios.get(`${API_BASE_URL}/photos`);
      setPhotos(phRes.data);

      // Fetch secret photos by passing correct password
      const secRes = await axios.post(`${API_BASE_URL}/photos/check-password`, {
        password: 'papa@123'
      });
      if (secRes.data.success) {
        setSecretPhotos(secRes.data.photos);
      }
    } catch (err) {
      console.warn('Could not retrieve admin data panels, backend might be offline.', err);
    }
  };

  useEffect(() => {
    if (isAuthorised) {
      refreshLists();
    }
  }, [isAuthorised]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin123' || adminPassword === 'papa@123') {
      setIsAuthorised(true);
      setError('');
    } else {
      setError('Incorrect admin authorization password.');
    }
  };

  const handleMemorySubmit = async (e) => {
    e.preventDefault();
    if (!memoryForm.title || !memoryForm.description || !memoryForm.year) {
      setError('Title, description and year are required.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMsg('');

    const formData = new FormData();
    formData.append('title', memoryForm.title);
    formData.append('description', memoryForm.description);
    formData.append('year', memoryForm.year);
    if (memoryForm.imageFile) {
      formData.append('image', memoryForm.imageFile);
    }

    try {
      if (memoryForm.id) {
        // Edit memory
        await axios.put(`${API_BASE_URL}/memories/${memoryForm.id}`, formData);
        setSuccessMsg('Memory updated successfully! 🎉');
      } else {
        // Create memory
        await axios.post(`${API_BASE_URL}/memories`, formData);
        setSuccessMsg('Memory created successfully! 🎉');
      }
      setMemoryForm({ id: null, title: '', description: '', year: '', imageFile: null });
      refreshLists();
      if (onRefreshData) onRefreshData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMemoryEdit = (mem) => {
    setMemoryForm({
      id: mem._id,
      title: mem.title,
      description: mem.description,
      year: mem.year,
      imageFile: null
    });
  };

  const handleMemoryDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this memory?')) return;
    setLoading(true);
    try {
      await axios.delete(`${API_BASE_URL}/memories/${id}`);
      setSuccessMsg('Memory deleted successfully.');
      refreshLists();
      if (onRefreshData) onRefreshData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoSubmit = async (e) => {
    e.preventDefault();
    if (!photoForm.imageFile) {
      setError('Please select an image file to upload.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMsg('');

    const formData = new FormData();
    formData.append('caption', photoForm.caption);
    formData.append('isSecret', photoForm.isSecret);
    formData.append('image', photoForm.imageFile);

    try {
      await axios.post(`${API_BASE_URL}/photos`, formData);
      setSuccessMsg(photoForm.isSecret ? 'Secret image uploaded! 🎉' : 'Photo uploaded to gallery! 🎉');
      setPhotoForm({ caption: '', imageFile: null, isSecret: false });
      
      // Clear input fields manually
      const fileInput = document.getElementById('photo-file-input');
      if (fileInput) fileInput.value = '';

      refreshLists();
      if (onRefreshData) onRefreshData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this photo?')) return;
    setLoading(true);
    try {
      await axios.delete(`${API_BASE_URL}/photos/${id}`);
      setSuccessMsg('Photo deleted successfully.');
      refreshLists();
      if (onRefreshData) onRefreshData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 p-3 rounded-full bg-[rgba(10,17,40,0.85)] border border-[rgba(243,167,18,0.25)] text-[#e2e8f0] hover:text-[#F3A712] hover:scale-105 transition-all shadow-md cursor-pointer"
        title="Admin Panel"
      >
        <Settings size={20} />
      </button>

      {/* Control Drawer / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[2000] bg-[rgba(10,17,40,0.85)] backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0a1128] border-2 border-[#F3A712] rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl relative">
            
            {/* Header */}
            <div className="p-6 border-b border-[rgba(243,167,18,0.2)] flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                <Settings className="text-[#F3A712]" /> Admin Management Panel
              </h2>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsAuthorised(false);
                  setAdminPassword('');
                  setError('');
                  setSuccessMsg('');
                }}
                className="text-slate-400 hover:text-white border-none bg-transparent cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {!isAuthorised ? (
                /* Auth Gate */
                <div className="max-w-md mx-auto py-12 text-center">
                  <h3 className="text-xl font-bold text-white mb-4">Enter Admin Password</h3>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <input
                      type="password"
                      placeholder="Password (admin123 or papa@123)..."
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] text-white text-center focus:border-[#F3A712] focus:outline-none"
                    />
                    {error && <p className="text-[#E63946] text-xs font-semibold">{error}</p>}
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#F3A712] to-[#D4AF37] text-[#0a1128] font-bold hover:scale-[1.02] transition-transform border-none cursor-pointer"
                    >
                      Authenticate
                    </button>
                  </form>
                </div>
              ) : (
                /* Main Admin Interface */
                <div className="space-y-6">
                  {/* Tabs */}
                  <div className="flex gap-4 border-b border-[rgba(255,255,255,0.1)] pb-3">
                    <button
                      onClick={() => setActiveTab('memories')}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors cursor-pointer border-none ${
                        activeTab === 'memories' ? 'bg-[#F3A712] text-[#0a1128]' : 'bg-transparent text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      Timeline Memories
                    </button>
                    <button
                      onClick={() => setActiveTab('gallery')}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors cursor-pointer border-none ${
                        activeTab === 'gallery' ? 'bg-[#F3A712] text-[#0a1128]' : 'bg-transparent text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      Gallery Photos
                    </button>
                    <button
                      onClick={() => setActiveTab('secret')}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors cursor-pointer border-none ${
                        activeTab === 'secret' ? 'bg-[#F3A712] text-[#0a1128]' : 'bg-transparent text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      Secret Surprise Image
                    </button>
                  </div>

                  {/* Feedback Messages */}
                  {error && <div className="p-3 bg-[rgba(230,57,70,0.1)] border border-[#E63946] text-[#E63946] rounded-xl text-sm">{error}</div>}
                  {successMsg && <div className="p-3 bg-[rgba(76,175,80,0.1)] border border-[#4CAF50] text-[#4CAF50] rounded-xl text-sm flex items-center gap-2"><Check size={16} /> {successMsg}</div>}

                  {/* Tab Contents */}
                  {activeTab === 'memories' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Add/Edit Form */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Calendar size={18} className="text-[#F3A712]" /> {memoryForm.id ? 'Edit Memory' : 'Add New Timeline Memory'}
                        </h3>
                        <form onSubmit={handleMemorySubmit} className="space-y-4">
                          <div>
                            <label className="text-xs text-[#94a3b8] block mb-1">Title</label>
                            <input
                              type="text"
                              value={memoryForm.title}
                              onChange={(e) => setMemoryForm({ ...memoryForm, title: e.target.value })}
                              className="w-full px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-white focus:border-[#F3A712] focus:outline-none text-sm"
                              placeholder="e.g. School Admission"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs text-[#94a3b8] block mb-1">Year / Date Text</label>
                              <input
                                type="text"
                                value={memoryForm.year}
                                onChange={(e) => setMemoryForm({ ...memoryForm, year: e.target.value })}
                                className="w-full px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-white focus:border-[#F3A712] focus:outline-none text-sm"
                                placeholder="e.g. March 2009"
                              />
                            </div>
                            <div>
                              <label className="text-xs text-[#94a3b8] block mb-1">Image Upload</label>
                              <input
                                type="file"
                                onChange={(e) => setMemoryForm({ ...memoryForm, imageFile: e.target.files[0] })}
                                className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#F3A712] file:text-[#0a1128] hover:file:opacity-90 cursor-pointer"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-xs text-[#94a3b8] block mb-1">Description</label>
                            <textarea
                              value={memoryForm.description}
                              onChange={(e) => setMemoryForm({ ...memoryForm, description: e.target.value })}
                              className="w-full px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-white focus:border-[#F3A712] focus:outline-none text-sm h-24"
                              placeholder="Describe this milestone memory..."
                            />
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="submit"
                              disabled={loading}
                              className="px-5 py-2 rounded-lg bg-[#F3A712] text-[#0a1128] font-bold text-sm hover:opacity-90 cursor-pointer border-none flex items-center gap-2"
                            >
                              <Upload size={16} /> {memoryForm.id ? 'Save Updates' : 'Add Memory'}
                            </button>
                            {memoryForm.id && (
                              <button
                                type="button"
                                onClick={() => setMemoryForm({ id: null, title: '', description: '', year: '', imageFile: null })}
                                className="px-5 py-2 rounded-lg bg-[rgba(255,255,255,0.1)] text-white font-semibold text-sm hover:bg-[rgba(255,255,255,0.15)] cursor-pointer border-none"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </form>
                      </div>

                      {/* Items List */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">Current Memories ({memories.length})</h3>
                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                          {memories.map((mem) => (
                            <div key={mem._id} className="p-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded-xl flex items-center justify-between gap-4">
                              <div className="overflow-hidden w-12 h-12 rounded-lg bg-slate-900 flex-shrink-0">
                                <img
                                  src={mem.imageUrl.startsWith('/uploads') ? `${IMAGE_BASE_URL}${mem.imageUrl}` : mem.imageUrl}
                                  alt={mem.title}
                                  className="w-full h-full object-cover"
                                  onError={(e) => { e.target.style.display = 'none'; }}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-white text-sm font-semibold truncate">{mem.title}</h4>
                                <p className="text-xs text-[#F3A712]">{mem.year}</p>
                              </div>
                              <div className="flex gap-1 flex-shrink-0">
                                <button
                                  onClick={() => handleMemoryEdit(mem)}
                                  className="p-1.5 rounded-lg bg-[rgba(255,255,255,0.05)] text-slate-400 hover:text-white hover:bg-[rgba(255,255,255,0.1)] border-none cursor-pointer"
                                >
                                  <Edit2 size={14} />
                                </button>
                                <button
                                  onClick={() => handleMemoryDelete(mem._id)}
                                  className="p-1.5 rounded-lg bg-[rgba(230,57,70,0.08)] text-[#E63946] hover:bg-[rgba(230,57,70,0.15)] border-none cursor-pointer"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'gallery' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Photo Uploader */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Image size={18} className="text-[#F3A712]" /> Upload Gallery Photo
                        </h3>
                        <form onSubmit={handlePhotoSubmit} className="space-y-4">
                          <div>
                            <label className="text-xs text-[#94a3b8] block mb-1">Image File</label>
                            <input
                              type="file"
                              id="photo-file-input"
                              onChange={(e) => setPhotoForm({ ...photoForm, imageFile: e.target.files[0] })}
                              className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#F3A712] file:text-[#0a1128] hover:file:opacity-90 cursor-pointer"
                            />
                          </div>

                          <div>
                            <label className="text-xs text-[#94a3b8] block mb-1">Caption / Description</label>
                            <input
                              type="text"
                              value={photoForm.caption}
                              onChange={(e) => setPhotoForm({ ...photoForm, caption: e.target.value })}
                              className="w-full px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-white focus:border-[#F3A712] focus:outline-none text-sm"
                              placeholder="e.g. Papa and me laughing ❤️"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2 rounded-lg bg-[#F3A712] text-[#0a1128] font-bold text-sm hover:opacity-90 cursor-pointer border-none flex items-center gap-2"
                          >
                            <Upload size={16} /> Upload Photo
                          </button>
                        </form>
                      </div>

                      {/* Photo Grid */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">Gallery Photos ({photos.length})</h3>
                        <div className="grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-2">
                          {photos.map((photo) => (
                            <div key={photo._id} className="relative aspect-square rounded-xl overflow-hidden group border border-[rgba(255,255,255,0.05)]">
                              <img
                                src={photo.url.startsWith('/uploads') ? `${IMAGE_BASE_URL}${photo.url}` : photo.url}
                                alt="Gallery item"
                                className="w-full h-full object-cover"
                              />
                              <button
                                onClick={() => handlePhotoDelete(photo._id)}
                                className="absolute top-1.5 right-1.5 p-1 rounded-md bg-[rgba(230,57,70,0.85)] text-white opacity-0 group-hover:opacity-100 transition-opacity border-none cursor-pointer"
                                title="Delete Photo"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'secret' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Upload Secret Image */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Lock size={18} className="text-[#F3A712]" /> Replace Secret Surprise Image
                        </h3>
                        <p className="text-xs text-[#94a3b8] mb-4">
                          Upload a photo that will appear inside the surprise envelope when Papa types the password `papa@123`.
                        </p>
                        
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const uploadSecret = async () => {
                            if (!secretForm.imageFile) {
                              setError('Please select an image file first.');
                              return;
                            }
                            setLoading(true);
                            setError('');
                            setSuccessMsg('');
                            
                            const formData = new FormData();
                            formData.append('isSecret', 'true');
                            formData.append('caption', 'Secret Surprise Gift ❤️');
                            formData.append('image', secretForm.imageFile);
                            
                            try {
                              await axios.post(`${API_BASE_URL}/photos`, formData);
                              setSuccessMsg('Secret surprise image updated successfully! 🎉');
                              setSecretForm({ imageFile: null });
                              refreshLists();
                              if (onRefreshData) onRefreshData();
                            } catch (err) {
                              setError(err.response?.data?.message || err.message);
                            } finally {
                              setLoading(false);
                            }
                          };
                          uploadSecret();
                        }} className="space-y-4">
                          <div>
                            <label className="text-xs text-[#94a3b8] block mb-1">New Secret Image File</label>
                            <input
                              type="file"
                              onChange={(e) => setSecretForm({ imageFile: e.target.files[0] })}
                              className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#F3A712] file:text-[#0a1128] hover:file:opacity-90 cursor-pointer"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2 rounded-lg bg-[#E63946] text-white font-bold text-sm hover:opacity-90 cursor-pointer border-none flex items-center gap-2"
                          >
                            <Upload size={16} /> Replace Secret Photo
                          </button>
                        </form>
                      </div>

                      {/* Display Current Secret Photos */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">Current Surprise Images ({secretPhotos.length})</h3>
                        <div className="grid grid-cols-2 gap-4">
                          {secretPhotos.length === 0 ? (
                            <p className="text-xs text-[#94a3b8] italic">No custom secret photo uploaded yet. Using preset seeder image.</p>
                          ) : (
                            secretPhotos.map((ph) => (
                              <div key={ph._id} className="relative aspect-square rounded-xl overflow-hidden group border border-[#F3A712]">
                                <img
                                  src={ph.url.startsWith('/uploads') ? `${IMAGE_BASE_URL}${ph.url}` : ph.url}
                                  alt="Surprise image"
                                  className="w-full h-full object-cover"
                                />
                                <button
                                  onClick={() => handlePhotoDelete(ph._id)}
                                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-[rgba(230,57,70,0.85)] text-white opacity-0 group-hover:opacity-100 transition-opacity border-none cursor-pointer"
                                  title="Delete"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPanel;
export { AdminPanel };
