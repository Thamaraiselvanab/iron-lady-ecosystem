import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { StatsBar } from './components/StatsBar';
import { LearnersTable } from './components/LearnersTable';
import { LearnerModal } from './components/LearnerModal';
import { supabase, Learner } from './lib/supabase';

function App() {
  const [learners, setLearners] = useState<Learner[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLearner, setEditingLearner] = useState<Learner | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLearners();
  }, []);

  const fetchLearners = async () => {
    try {
      const { data, error } = await supabase
        .from('learners')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLearners(data || []);
    } catch (error) {
      console.error('Error fetching learners:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLearner = async (learner: Omit<Learner, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('learners')
        .insert([learner])
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        setLearners([data[0], ...learners]);
      }

      await fetchLearners();
      return true;
    } catch (error) {
      console.error('Error adding learner:', error);
      throw error;
    }
  };

  const handleUpdateLearner = async (learner: Omit<Learner, 'id' | 'created_at' | 'updated_at'>) => {
    if (!editingLearner) return false;

    try {
      const { error } = await supabase
        .from('learners')
        .update({
          ...learner,
          updated_at: new Date().toISOString()
        })
        .eq('id', editingLearner.id);

      if (error) throw error;

      setLearners(learners.map(l => l.id === editingLearner.id ? { ...l, ...learner, updated_at: new Date().toISOString() } : l));
      await fetchLearners();
      setEditingLearner(null);
      return true;
    } catch (error) {
      console.error('Error updating learner:', error);
      throw error;
    }
  };

  const handleDeleteLearner = async (id: string) => {
    try {
      const { error } = await supabase
        .from('learners')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchLearners();
    } catch (error) {
      console.error('Error deleting learner:', error);
    }
  };

  const handleEdit = (learner: Learner) => {
    setEditingLearner(learner);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLearner(null);
  };

  const handleSave = async (learner: Omit<Learner, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      if (editingLearner) {
        await handleUpdateLearner(learner);
      } else {
        await handleAddLearner(learner);
      }
      return true;
    } catch (error) {
      console.error('Error saving learner:', error);
      return false;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">War Path Dashboard</h1>
                <p className="text-slate-600 mt-1">Track and audit student breakthrough goals</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#4A148C] to-[#6A1B9A] text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" />
                Add Learner
              </button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4A148C]"></div>
              </div>
            ) : (
              <>
                <StatsBar learners={learners} />
                <LearnersTable
                  learners={learners}
                  onEdit={handleEdit}
                  onDelete={handleDeleteLearner}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <LearnerModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        learner={editingLearner}
      />
    </div>
  );
}

export default App;
