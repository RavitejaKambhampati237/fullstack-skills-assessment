package com.assessment.usernotes.service.impl;

import com.assessment.usernotes.dto.UserRequest;
import com.assessment.usernotes.dto.UserResponse;
import com.assessment.usernotes.entity.User;
import com.assessment.usernotes.exception.BadRequestException;
import com.assessment.usernotes.exception.ResourceNotFoundException;
import com.assessment.usernotes.mapper.UserMapper;
import com.assessment.usernotes.repository.UserRepository;
import com.assessment.usernotes.service.UserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserServiceImpl(UserRepository userRepository, UserMapper userMapper) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getUserById(Long id) {
        User user = findUserById(id);
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse createUser(UserRequest request) {
        validateEmailForCreate(request.getEmail());
        User savedUser = userRepository.save(userMapper.toEntity(request));
        return userMapper.toResponse(savedUser);
    }

    @Override
    public UserResponse updateUser(Long id, UserRequest request) {
        User existingUser = findUserById(id);
        validateEmailForUpdate(id, request.getEmail());
        userMapper.updateEntity(existingUser, request);
        User savedUser = userRepository.save(existingUser);
        return userMapper.toResponse(savedUser);
    }

    @Override
    public void deleteUser(Long id) {
        User existingUser = findUserById(id);
        userRepository.delete(existingUser);
    }

    private User findUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + id));
    }

    private void validateEmailForCreate(String email) {
        if (userRepository.existsByEmailIgnoreCase(email.trim())) {
            throw new BadRequestException("A user with this email already exists");
        }
    }

    private void validateEmailForUpdate(Long id, String email) {
        userRepository.findByEmailIgnoreCase(email.trim())
                .filter(user -> !user.getId().equals(id))
                .ifPresent(user -> {
                    throw new BadRequestException("A user with this email already exists");
                });
    }
}
