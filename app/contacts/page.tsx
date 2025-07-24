'use client';

import { useState, useMemo } from 'react';
import { 
  Users, Search, Star, MapPin, Building, 
  Mail, Calendar, Trophy, Zap 
} from 'lucide-react';
import { STRATEGIC_CONTACTS, getContactsStats, type Contact } from '@/lib/contacts-database';

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<'all' | 'France' | 'Israel'>('all');
  const [selectedPriority, setSelectedPriority] = useState<'all' | 'HIGH' | 'MEDIUM' | 'LOW'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | Contact['category']>('all');

  const stats = getContactsStats();

  const filteredContacts = useMemo(() => {
    return STRATEGIC_CONTACTS.filter(contact => {
      const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           contact.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           contact.role.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCountry = selectedCountry === 'all' || contact.country === selectedCountry;
      const matchesPriority = selectedPriority === 'all' || contact.priority === selectedPriority;
      const matchesCategory = selectedCategory === 'all' || contact.category === selectedCategory;

      return matchesSearch && matchesCountry && matchesPriority && matchesCategory;
    }).sort((a, b) => b.score - a.score);
  }, [searchTerm, selectedCountry, selectedPriority, selectedCategory]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-400 bg-red-900/20 border-red-500';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-900/20 border-yellow-500';
      case 'LOW': return 'text-green-400 bg-green-900/20 border-green-500';
      default: return 'text-gray-400 bg-gray-900/20 border-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'VC': return '💰';
      case 'Government': return '🏛️';
      case 'Startup': return '🚀';
      case 'Research': return '🔬';
      case 'Corporate': return '🏢';
      case 'Media': return '📰';
      default: return '👤';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500';
      case 'Pending': return 'bg-yellow-500';
      case 'Contacted': return 'bg-blue-500';
      case 'Investor': return 'bg-purple-500';
      case 'Ecosystem': return 'bg-cyan-500';
      case 'Media': return 'bg-pink-500';
      case 'Government': return 'bg-indigo-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-8 h-8 text-blue-400" />
          <h1 className="text-4xl font-bold">DreamAI Strategic Contacts</h1>
          <span className="text-sm bg-blue-600 px-2 py-1 rounded">{stats.total} contacts</span>
        </div>
        <p className="text-gray-400">
          France-Israel ecosystem: VCs, government partners, startup leaders & research institutions
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span className="text-sm text-gray-400">High Priority</span>
          </div>
          <div className="text-2xl font-bold">{stats.byPriority.HIGH}</div>
          <div className="text-xs text-gray-500">Key strategic contacts</div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-500 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-6 h-6 text-green-400" />
            <span className="text-sm text-gray-400">France</span>
          </div>
          <div className="text-2xl font-bold">{stats.byCountry.France}</div>
          <div className="text-xs text-gray-500">French ecosystem</div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border border-cyan-500 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Star className="w-6 h-6 text-cyan-400" />
            <span className="text-sm text-gray-400">Israel</span>
          </div>
          <div className="text-2xl font-bold">{stats.byCountry.Israel}</div>
          <div className="text-xs text-gray-500">Israeli ecosystem</div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-6 h-6 text-purple-400" />
            <span className="text-sm text-gray-400">Avg Score</span>
          </div>
          <div className="text-2xl font-bold">{stats.avgScore}</div>
          <div className="text-xs text-gray-500">Quality rating</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value as 'all' | 'France' | 'Israel')}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Countries</option>
            <option value="France">🇫🇷 France</option>
            <option value="Israel">🇮🇱 Israel</option>
          </select>

          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value as 'all' | 'HIGH' | 'MEDIUM' | 'LOW')}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Priorities</option>
            <option value="HIGH">🔴 High Priority</option>
            <option value="MEDIUM">🟡 Medium Priority</option>
            <option value="LOW">🟢 Low Priority</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as 'all' | Contact['category'])}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Categories</option>
            <option value="VC">💰 Venture Capital</option>
            <option value="Government">🏛️ Government</option>
            <option value="Startup">🚀 Startup</option>
            <option value="Research">🔬 Research</option>
            <option value="Corporate">🏢 Corporate</option>
            <option value="Media">📰 Media</option>
          </select>
        </div>
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContacts.map((contact) => (
          <div 
            key={contact.id} 
            className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-blue-500 transition-colors"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getCategoryIcon(contact.category)}</span>
                <span className="text-xs text-gray-400">{contact.country === 'France' ? '🇫🇷' : '🇮🇱'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(contact.status)}`}></div>
                <span className={`text-xs px-2 py-1 rounded border ${getPriorityColor(contact.priority)}`}>
                  {contact.priority}
                </span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mb-3">
              <h3 className="text-lg font-bold text-white mb-1">{contact.name}</h3>
              <p className="text-sm text-gray-400 mb-1">{contact.role}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Building className="w-3 h-3" />
                <span>{contact.company}</span>
              </div>
            </div>

            {/* Score */}
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-bold">{contact.score}/100</span>
              <div className="flex-1 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-500 to-green-500 h-2 rounded-full" 
                  style={{ width: `${contact.score}%` }}
                ></div>
              </div>
            </div>

            {/* Context & Relevance */}
            <div className="mb-3">
              <p className="text-xs text-gray-400 mb-1">{contact.context}</p>
              <p className="text-xs text-blue-400">{contact.relevance}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-700">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Mail className="w-3 h-3" />
                <span className="truncate max-w-[120px]">{contact.email}</span>
              </div>
              {contact.nextContact && (
                <div className="flex items-center gap-1 text-xs text-green-400">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(contact.nextContact).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl text-gray-400 mb-2">No contacts found</h3>
          <p className="text-gray-500">Try adjusting your search filters</p>
        </div>
      )}
    </div>
  );
}